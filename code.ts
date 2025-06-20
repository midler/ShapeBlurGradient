interface BlurGradientMessage {
  type: string;
  count: number;
  blur: number;
  opacity: number;
  random: boolean;
}

function getRandomColor(): { r: number; g: number; b: number } {
  return {
    r: Math.random(),
    g: Math.random(),
    b: Math.random()
  };
}

function getPredefinedColor(index: number, total: number): { r: number; g: number; b: number } {
  const hue = (index / total) * 360;
  // Convert HSL to RGB (simplified version)
  const h = hue / 60;
  const s = 0.8;
  const l = 0.6;

  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs((h % 2) - 1));
  const m = l - c/2;

  let r = 0, g = 0, b = 0;
  if (h >= 0 && h < 1) { r = c; g = x; }
  else if (h >= 1 && h < 2) { r = x; g = c; }
  else if (h >= 2 && h < 3) { g = c; b = x; }
  else if (h >= 3 && h < 4) { g = x; b = c; }
  else if (h >= 4 && h < 5) { r = x; b = c; }
  else if (h >= 5 && h < 6) { r = c; b = x; }

  return {
    r: r + m,
    g: g + m,
    b: b + m
  };
}


// Runs this code if the plugin is run in Figma
if (figma.editorType === 'figma') {
  figma.showUI(__html__, { width: 420, height: 340 });

  figma.ui.onmessage = async (msg: BlurGradientMessage) => {
    if (msg.type === 'create-blur-gradient') {
      const selection = figma.currentPage.selection;

      if (selection.length !== 1) {
        figma.notify('Please select exactly one object');
        return;
      }

      const target = selection[0];
      const bounds = target.absoluteBoundingBox;

      if (!bounds) {
        figma.notify('Cannot determine object bounds');
        return;
      }

      let parent: BaseNode & ChildrenMixin;
      let insertIndex: number;
      if (target.type === 'FRAME') {
        parent = target as FrameNode;
        insertIndex = parent.children.length; // В конец выделенного фрейма
      } else {
        parent = target.parent || figma.currentPage;
        insertIndex = parent.children.indexOf(target) + 1;
      }
      const frame = figma.createFrame();
      frame.resize(bounds.width, bounds.height);

      if (target.type === 'FRAME') {
        frame.x = 0;
        frame.y = 0;
      } else {
        // target не является фреймом, frame будет его соседом
        // parent здесь это target.parent
        // bounds.x и bounds.y - это АБСОЛЮТНЫЕ координаты верхнего левого угла target
        // Нам нужно преобразовать эти абсолютные координаты в локальные относительно parent
        let parentTransformForCoords: Transform;
        if (parent.type === 'PAGE') {
          // Трансформация страницы относительно канваса - единичная матрица
          parentTransformForCoords = [[1, 0, 0], [0, 1, 0]];
        } else {
          // Если родитель не страница, то это должен быть SceneNode (Frame, Group, и т.д.),
          // у которого есть absoluteTransform.
          // Убедимся, что TypeScript это понимает.
          parentTransformForCoords = (parent as SceneNode).absoluteTransform;
        }

        // P_abs = [[a, c, tx_p], [b, d, ty_p]]
        const a = parentTransformForCoords[0][0];
        const c = parentTransformForCoords[0][1];
        const tx_p = parentTransformForCoords[0][2];
        const b = parentTransformForCoords[1][0];
        const d = parentTransformForCoords[1][1];
        const ty_p = parentTransformForCoords[1][2];

        const det = a * d - b * c;

        if (Math.abs(det) < 1e-6) { // Проверка на вырожденное преобразование
          frame.x = target.x; // Фоллбэк, может быть неточным при сильных трансформациях родителя
          frame.y = target.y;
        } else {
          frame.x = (d * (bounds.x - tx_p) - c * (bounds.y - ty_p)) / det;
          frame.y = (a * (bounds.y - ty_p) - b * (bounds.x - tx_p)) / det;
        }
      }

      frame.fills = [];
      frame.clipsContent = true;
      frame.name = "Blur Gradient";
      parent.insertChild(insertIndex, frame);

      // Варианты форм: только треугольник, круг, квадрат
      const shapeTypes = ['ELLIPSE', 'RECTANGLE', 'TRIANGLE'];

      const createdShapes: SceneNode[] = [];
      for (let i = 0; i < msg.count; i++) {
        // Выбор формы
        const shapeType = shapeTypes[Math.floor(Math.random() * shapeTypes.length)];
        let shape: SceneNode | null = null;
        const w = Math.min(bounds.width, bounds.height) * (0.3 + Math.random() * 0.5);
        const h = w;
        if (shapeType === 'ELLIPSE') {
          shape = figma.createEllipse();
          shape.resize(w, h);
        } else if (shapeType === 'RECTANGLE') {
          shape = figma.createRectangle();
          shape.resize(w, h);
        } else if (shapeType === 'TRIANGLE') {
          const polygon = figma.createPolygon();
          polygon.pointCount = 3;
          polygon.resize(w, h);
          shape = polygon;
        }
        if (shape) {
          shape.x = Math.random() * (bounds.width - w);
          shape.y = Math.random() * (bounds.height - h);
          shape.fills = [{
            type: 'SOLID',
            color: msg.random ? getRandomColor() : getPredefinedColor(i, msg.count),
            opacity: msg.opacity
          }];
          shape.effects = [{
            type: "LAYER_BLUR",
            radius: msg.blur > 0 ? msg.blur : 200 + Math.random() * 200,
            visible: true
          } as BlurEffect];
          frame.appendChild(shape);
          createdShapes.push(shape);
        }
      }
      figma.currentPage.selection = createdShapes;
    }

    // Make sure to close the plugin when you're done. Otherwise the plugin will
    // keep running, which shows the cancel button at the bottom of the screen.
    // figma.closePlugin();
  };
}

// Runs this code if the plugin is run in FigJam
if (figma.editorType === 'figjam') {
  // This plugin will open a window to prompt the user to enter a number, and
  // it will then create that many shapes and connectors on the screen.

  // This shows the HTML page in "ui.html".
  figma.showUI(__html__);

  // Calls to "parent.postMessage" from within the HTML page will trigger this
  // callback. The callback will be passed the "pluginMessage" property of the
  // posted message.
  figma.ui.onmessage =  (msg: {type: string, count: number}) => {
    // One way of distinguishing between different types of messages sent from
    // your HTML page is to use an object with a "type" property like this.
    if (msg.type === 'create-shapes') {
      // This plugin creates shapes and connectors on the screen.
      const numberOfShapes = msg.count;

      const nodes: SceneNode[] = [];
      for (let i = 0; i < numberOfShapes; i++) {
        const shape = figma.createShapeWithText();
        // You can set shapeType to one of: 'SQUARE' | 'ELLIPSE' | 'ROUNDED_RECTANGLE' | 'DIAMOND' | 'TRIANGLE_UP' | 'TRIANGLE_DOWN' | 'PARALLELOGRAM_RIGHT' | 'PARALLELOGRAM_LEFT'
        shape.shapeType = 'ROUNDED_RECTANGLE';
        shape.x = i * (shape.width + 200);
        shape.fills = [{ type: 'SOLID', color: { r: 1, g: 0.5, b: 0 } }];
        figma.currentPage.appendChild(shape);
        nodes.push(shape);
      }

      for (let i = 0; i < numberOfShapes - 1; i++) {
        const connector = figma.createConnector();
        connector.strokeWeight = 8;

        connector.connectorStart = {
          endpointNodeId: nodes[i].id,
          magnet: 'AUTO',
        };

        connector.connectorEnd = {
          endpointNodeId: nodes[i + 1].id,
          magnet: 'AUTO',
        };
      }

      figma.currentPage.selection = nodes;
      figma.viewport.scrollAndZoomIntoView(nodes);
    }

    // Make sure to close the plugin when you're done. Otherwise the plugin will
    // keep running, which shows the cancel button at the bottom of the screen.
    figma.closePlugin();
  };
}

// Runs this code if the plugin is run in Slides
if (figma.editorType === 'slides') {
  // This plugin will open a window to prompt the user to enter a number, and
  // it will then create that many slides on the screen.

  // This shows the HTML page in "ui.html".
  figma.showUI(__html__);

  // Calls to "parent.postMessage" from within the HTML page will trigger this
  // callback. The callback will be passed the "pluginMessage" property of the
  // posted message.
  figma.ui.onmessage =  (msg: {type: string, count: number}) => {
    // One way of distinguishing between different types of messages sent from
    // your HTML page is to use an object with a "type" property like this.
    if (msg.type === 'create-shapes') {
      // This plugin creates slides and puts the user in grid view.
      const numberOfSlides = msg.count;

      const nodes: SlideNode[] = [];
      for (let i = 0; i < numberOfSlides; i++) {
        const slide = figma.createSlide();
        nodes.push(slide);
      }

      figma.viewport.slidesView = 'grid';
      figma.currentPage.selection = nodes;
    }

    // Make sure to close the plugin when you're done. Otherwise the plugin will
    // keep running, which shows the cancel button at the bottom of the screen.
    figma.closePlugin();
  };
}

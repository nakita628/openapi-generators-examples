import { type, scope } from 'arktype'

export const VariableAliasSchema = type({
  type: "'VARIABLE_ALIAS'",
  id: type('string').describe(
    'The id of the variable that the current variable is aliased to. This variable can be a local or remote variable, and both can be retrieved via the GET /v1/files/:file_key/variables/local endpoint.',
  ),
}).describe('Contains a variable alias')

export type VariableAliasSchema = typeof VariableAliasSchema.infer

export const IsLayerTraitSchema = type({
  id: type('string').describe('A string uniquely identifying this node within the document.'),
  name: type('string').describe('The name given to the node by the user in the tool.'),
  type: type('string').describe('The type of the node'),
  'visible?': type('boolean').describe('Whether or not the node is visible on the canvas.'),
  'locked?': type('boolean').describe('If true, layer is locked and cannot be edited'),
  'isFixed?': type('boolean').describe('Whether the layer is fixed while the parent is scrolling'),
  scrollBehavior: type("'SCROLLS' | 'FIXED' | 'STICKY_SCROLLS'").describe(
    'How layer should be treated when the frame is resized',
  ),
  'rotation?': type('number').describe('The rotation of the node, if not 0.'),
  'componentPropertyReferences?': type({ '[string]': 'string' }).describe(
    "A mapping of a layer's property to component property name of component properties attached to this node. The component property name can be used to look up more information on the corresponding component's or component set's componentPropertyDefinitions.",
  ),
  'pluginData?': type('unknown').describe(
    'Data written by plugins that is visible only to the plugin that wrote it. Requires the `pluginData` to include the ID of the plugin.',
  ),
  'sharedPluginData?': type('unknown').describe(
    'Data written by plugins that is visible to all plugins. Requires the `pluginData` parameter to include the string "shared".',
  ),
  'boundVariables?': type({
    'size?': type({ 'x?': VariableAliasSchema, 'y?': VariableAliasSchema }),
    'individualStrokeWeights?': type({
      'top?': VariableAliasSchema,
      'bottom?': VariableAliasSchema,
      'left?': VariableAliasSchema,
      'right?': VariableAliasSchema,
    }),
    'characters?': VariableAliasSchema,
    'itemSpacing?': VariableAliasSchema,
    'paddingLeft?': VariableAliasSchema,
    'paddingRight?': VariableAliasSchema,
    'paddingTop?': VariableAliasSchema,
    'paddingBottom?': VariableAliasSchema,
    'visible?': VariableAliasSchema,
    'topLeftRadius?': VariableAliasSchema,
    'topRightRadius?': VariableAliasSchema,
    'bottomLeftRadius?': VariableAliasSchema,
    'bottomRightRadius?': VariableAliasSchema,
    'minWidth?': VariableAliasSchema,
    'maxWidth?': VariableAliasSchema,
    'minHeight?': VariableAliasSchema,
    'maxHeight?': VariableAliasSchema,
    'counterAxisSpacing?': VariableAliasSchema,
    'opacity?': VariableAliasSchema,
    'fontFamily?': type(VariableAliasSchema).array(),
    'fontSize?': type(VariableAliasSchema).array(),
    'fontStyle?': type(VariableAliasSchema).array(),
    'fontWeight?': type(VariableAliasSchema).array(),
    'letterSpacing?': type(VariableAliasSchema).array(),
    'lineHeight?': type(VariableAliasSchema).array(),
    'paragraphSpacing?': type(VariableAliasSchema).array(),
    'paragraphIndent?': type(VariableAliasSchema).array(),
    'fills?': type(VariableAliasSchema).array(),
    'strokes?': type(VariableAliasSchema).array(),
    'componentProperties?': type({ '[string]': VariableAliasSchema }),
    'textRangeFills?': type(VariableAliasSchema).array(),
    'effects?': type(VariableAliasSchema).array(),
    'layoutGrids?': type(VariableAliasSchema).array(),
    'rectangleCornerRadii?': type({
      'RECTANGLE_TOP_LEFT_CORNER_RADIUS?': VariableAliasSchema,
      'RECTANGLE_TOP_RIGHT_CORNER_RADIUS?': VariableAliasSchema,
      'RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS?': VariableAliasSchema,
      'RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS?': VariableAliasSchema,
    }),
  }).describe(
    'A mapping of field to the variables applied to this field. Most fields will only map to a single `VariableAlias`. However, for properties like `fills`, `strokes`, `size`, `componentProperties`, and `textRangeFills`, it is possible to have multiple variables bound to the field.',
  ),
  'explicitVariableModes?': type({ '[string]': 'string' }).describe(
    'A mapping of variable collection ID to mode ID representing the explicitly set modes for this node.',
  ),
})

export type IsLayerTraitSchema = typeof IsLayerTraitSchema.infer

export const BlendModeSchema = type
  .enumerated(
    'PASS_THROUGH',
    'NORMAL',
    'DARKEN',
    'MULTIPLY',
    'LINEAR_BURN',
    'COLOR_BURN',
    'LIGHTEN',
    'SCREEN',
    'LINEAR_DODGE',
    'COLOR_DODGE',
    'OVERLAY',
    'SOFT_LIGHT',
    'HARD_LIGHT',
    'DIFFERENCE',
    'EXCLUSION',
    'HUE',
    'SATURATION',
    'COLOR',
    'LUMINOSITY',
  )
  .describe(
    'This type is a string enum with the following possible values\n\nNormal blends:\n- `PASS_THROUGH` (only applicable to objects with children)\n- `NORMAL`\n\nDarken:\n- `DARKEN`\n- `MULTIPLY`\n- `LINEAR_BURN`\n- `COLOR_BURN`\n\nLighten:\n- `LIGHTEN`\n- `SCREEN`\n- `LINEAR_DODGE`\n- `COLOR_DODGE`\n\nContrast:\n- `OVERLAY`\n- `SOFT_LIGHT`\n- `HARD_LIGHT`\n\nInversion:\n- `DIFFERENCE`\n- `EXCLUSION`\n\nComponent:\n- `HUE`\n- `SATURATION`\n- `COLOR`\n- `LUMINOSITY`',
  )

export type BlendModeSchema = typeof BlendModeSchema.infer

export const HasBlendModeAndOpacityTraitSchema = type({
  blendMode: BlendModeSchema.describe(
    'How this node blends with nodes behind it in the scene (see blend mode section for more details)',
  ),
  'opacity?': type('number >= 0 & number <= 1').describe('Opacity of the node'),
})

export type HasBlendModeAndOpacityTraitSchema = typeof HasBlendModeAndOpacityTraitSchema.infer

export const RectangleSchema = type({
  x: type('number').describe('X coordinate of top left corner of the rectangle.'),
  y: type('number').describe('Y coordinate of top left corner of the rectangle.'),
  width: type('number').describe('Width of the rectangle.'),
  height: type('number').describe('Height of the rectangle.'),
}).describe('A rectangle that expresses a bounding box in absolute coordinates.')

export type RectangleSchema = typeof RectangleSchema.infer

export const LayoutConstraintSchema = type({
  vertical: type("'TOP' | 'BOTTOM' | 'CENTER' | 'TOP_BOTTOM' | 'SCALE'").describe(
    'Vertical constraint (relative to containing frame) as an enum:\n\n- `TOP`: Node is laid out relative to top of the containing frame\n- `BOTTOM`: Node is laid out relative to bottom of the containing frame\n- `CENTER`: Node is vertically centered relative to containing frame\n- `TOP_BOTTOM`: Both top and bottom of node are constrained relative to containing frame (node stretches with frame)\n- `SCALE`: Node scales vertically with containing frame',
  ),
  horizontal: type("'LEFT' | 'RIGHT' | 'CENTER' | 'LEFT_RIGHT' | 'SCALE'").describe(
    'Horizontal constraint (relative to containing frame) as an enum:\n\n- `LEFT`: Node is laid out relative to left of the containing frame\n- `RIGHT`: Node is laid out relative to right of the containing frame\n- `CENTER`: Node is horizontally centered relative to containing frame\n- `LEFT_RIGHT`: Both left and right of node are constrained relative to containing frame (node stretches with frame)\n- `SCALE`: Node scales horizontally with containing frame',
  ),
}).describe('Layout constraint relative to containing Frame')

export type LayoutConstraintSchema = typeof LayoutConstraintSchema.infer

export const TransformSchema = type(type(type('number[]').and(type('unknown[] == 3'))).array())
  .and(type('unknown[] == 2'))
  .describe(
    'A transformation matrix is standard way in computer graphics to represent translation and rotation. These are the top two rows of a 3x3 matrix. The bottom row of the matrix is assumed to be [0, 0, 1]. This is known as an affine transform and is enough to represent translation, rotation, and skew.\n\nThe identity transform is [[1, 0, 0], [0, 1, 0]].\n\nA translation matrix will typically look like:\n\n```\n[[1, 0, tx],\n  [0, 1, ty]]\n```\n\nand a rotation matrix will typically look like:\n\n```\n[[cos(angle), sin(angle), 0],\n  [-sin(angle), cos(angle), 0]]\n```\n\nAnother way to think about this transform is as three vectors:\n\n- The x axis (t[0][0], t[1][0])\n- The y axis (t[0][1], t[1][1])\n- The translation offset (t[0][2], t[1][2])\n\nThe most common usage of the Transform matrix is the `relativeTransform property`. This particular usage of the matrix has a few additional restrictions. The translation offset can take on any value but we do enforce that the axis vectors are unit vectors (i.e. have length 1). The axes are not required to be at 90° angles to each other.',
  )

export type TransformSchema = typeof TransformSchema.infer

export const VectorSchema = type({
  x: type('number').describe('X coordinate of the vector.'),
  y: type('number').describe('Y coordinate of the vector.'),
}).describe('A 2d vector.')

export type VectorSchema = typeof VectorSchema.infer

export const HasLayoutTraitSchema = type({
  absoluteBoundingBox: type(RectangleSchema)
    .or('null')
    .describe('Bounding box of the node in absolute space coordinates.'),
  absoluteRenderBounds: type(RectangleSchema)
    .or('null')
    .describe(
      "The actual bounds of a node accounting for drop shadows, thick strokes, and anything else that may fall outside the node's regular bounding box defined in `x`, `y`, `width`, and `height`. The `x` and `y` inside this property represent the absolute position of the node on the page. This value will be `null` if the node is invisible.",
    ),
  'preserveRatio?': type('boolean').describe('Keep height and width constrained to same ratio.'),
  'constraints?': LayoutConstraintSchema.describe(
    'Horizontal and vertical layout constraints for node.',
  ),
  'relativeTransform?': TransformSchema.describe(
    'The top two rows of a matrix that represents the 2D transform of this node relative to its parent. The bottom row of the matrix is implicitly always (0, 0, 1). Use to transform coordinates in geometry. Only present if `geometry=paths` is passed.',
  ),
  'size?': VectorSchema.describe(
    'Width and height of element. This is different from the width and height of the bounding box in that the absolute bounding box represents the element after scaling and rotation. Only present if `geometry=paths` is passed.',
  ),
  'layoutAlign?': type("'INHERIT' | 'STRETCH' | 'MIN' | 'CENTER' | 'MAX'").describe(
    '\nDetermines if the layer should stretch along the parent\'s counter axis. This property is only provided for direct children of auto-layout frames.\n\n- `INHERIT`\n- `STRETCH`\n\nIn previous versions of auto layout, determined how the layer is aligned inside an auto-layout frame. This property is only provided for direct children of auto-layout frames.\n\n- `MIN`\n- `CENTER`\n- `MAX`\n- `STRETCH`\n\nIn horizontal auto-layout frames, "MIN" and "MAX" correspond to "TOP" and "BOTTOM". In vertical auto-layout frames, "MIN" and "MAX" correspond to "LEFT" and "RIGHT".',
  ),
  'layoutGrow?': type('0 | 1').describe(
    "This property is applicable only for direct children of auto-layout frames, ignored otherwise. Determines whether a layer should stretch along the parent's primary axis. A `0` corresponds to a fixed size and `1` corresponds to stretch.",
  ),
  'layoutPositioning?': type("'AUTO' | 'ABSOLUTE'").describe(
    "Determines whether a layer's size and position should be determined by auto-layout settings or manually adjustable.",
  ),
  'minWidth?': type('number').describe(
    'The minimum width of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
  ),
  'maxWidth?': type('number').describe(
    'The maximum width of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
  ),
  'minHeight?': type('number').describe(
    'The minimum height of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
  ),
  'maxHeight?': type('number').describe(
    'The maximum height of the frame. This property is only applicable for auto-layout frames or direct children of auto-layout frames.',
  ),
  'layoutSizingHorizontal?': type("'FIXED' | 'HUG' | 'FILL'").describe(
    'The horizontal sizing setting on this auto-layout frame or frame child.\n- `FIXED`\n- `HUG`: only valid on auto-layout frames and text nodes\n- `FILL`: only valid on auto-layout frame children',
  ),
  'layoutSizingVertical?': type("'FIXED' | 'HUG' | 'FILL'").describe(
    'The vertical sizing setting on this auto-layout frame or frame child.\n- `FIXED`\n- `HUG`: only valid on auto-layout frames and text nodes\n- `FILL`: only valid on auto-layout frame children',
  ),
  'gridRowCount?': type('number').describe(
    'The number of rows in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
  ),
  'gridColumnCount?': type('number').describe(
    'The number of columns in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
  ),
  'gridRowGap?': type('number').describe(
    'The distance between rows in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
  ),
  'gridColumnGap?': type('number').describe(
    'The distance between columns in the grid layout. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
  ),
  'gridColumnsSizing?': type('string').describe(
    'The string for the CSS grid-template-columns property. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
  ),
  'gridRowsSizing?': type('string').describe(
    'The string for the CSS grid-template-rows property. This property is only applicable for auto-layout frames with `layoutMode: "GRID"`.',
  ),
  'gridChildHorizontalAlign?': type("'AUTO' | 'MIN' | 'CENTER' | 'MAX'").describe(
    'Determines how a GRID frame\'s child should be aligned in the horizontal direction within its grid area. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
  ),
  'gridChildVerticalAlign?': type("'AUTO' | 'MIN' | 'CENTER' | 'MAX'").describe(
    'Determines how a GRID frame\'s child should be aligned in the vertical direction within its grid area. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
  ),
  'gridRowSpan?': type('number').describe(
    'The number of rows that a GRID frame\'s child should span. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
  ),
  'gridColumnSpan?': type('number').describe(
    'The number of columns that a GRID frame\'s child should span. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
  ),
  'gridRowAnchorIndex?': type('number').describe(
    'The index of the row that a GRID frame\'s child should be anchored to. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
  ),
  'gridColumnAnchorIndex?': type('number').describe(
    'The index of the column that a GRID frame\'s child should be anchored to. This property is only applicable for direct children of frames with `layoutMode: "GRID"`.',
  ),
})

export type HasLayoutTraitSchema = typeof HasLayoutTraitSchema.infer

export const RGBASchema = type({
  r: type('number >= 0 & number <= 1').describe('Red channel value, between 0 and 1.'),
  g: type('number >= 0 & number <= 1').describe('Green channel value, between 0 and 1.'),
  b: type('number >= 0 & number <= 1').describe('Blue channel value, between 0 and 1.'),
  a: type('number >= 0 & number <= 1').describe('Alpha channel value, between 0 and 1.'),
}).describe('An RGBA color')

export type RGBASchema = typeof RGBASchema.infer

export const BasePaintSchema = type({
  'visible?': type('boolean').describe('Is the paint enabled?'),
  'opacity?': type('number >= 0 & number <= 1').describe(
    'Overall opacity of paint (colors within the paint can also have opacity values which would blend with this)',
  ),
  blendMode: BlendModeSchema.describe('How this node blends with nodes behind it in the scene'),
})

export type BasePaintSchema = typeof BasePaintSchema.infer

export const SolidPaintSchema = type(
  type({
    type: type("'SOLID'").describe(
      'The string literal "SOLID" representing the paint\'s type. Always check the `type` before reading other properties.',
    ),
    color: RGBASchema.describe('Solid color of the paint'),
    'boundVariables?': type({ 'color?': VariableAliasSchema }).describe(
      'The variables bound to a particular field on this paint',
    ),
  }).describe('A solid color'),
).and(BasePaintSchema)

export type SolidPaintSchema = typeof SolidPaintSchema.infer

export const ColorStopSchema = type({
  position: type('number').describe(
    'Value between 0 and 1 representing position along gradient axis.',
  ),
  color: RGBASchema.describe('Color attached to corresponding position.'),
  'boundVariables?': type({ 'color?': VariableAliasSchema }).describe(
    'The variables bound to a particular gradient stop',
  ),
}).describe(
  'A single color stop with its position along the gradient axis, color, and bound variables if any',
)

export type ColorStopSchema = typeof ColorStopSchema.infer

export const GradientPaintSchema = type(
  type({
    type: type(
      "'GRADIENT_LINEAR' | 'GRADIENT_RADIAL' | 'GRADIENT_ANGULAR' | 'GRADIENT_DIAMOND'",
    ).describe(
      "The string literal representing the paint's type. Always check the `type` before reading other properties.",
    ),
    gradientHandlePositions: type(VectorSchema)
      .array()
      .describe(
        'This field contains three vectors, each of which are a position in normalized object space (normalized object space is if the top left corner of the bounding box of the object is (0, 0) and the bottom right is (1,1)). The first position corresponds to the start of the gradient (value 0 for the purposes of calculating gradient stops), the second position is the end of the gradient (value 1), and the third handle position determines the width of the gradient.',
      ),
    gradientStops: type(ColorStopSchema)
      .array()
      .describe(
        'Positions of key points along the gradient axis with the colors anchored there. Colors along the gradient are interpolated smoothly between neighboring gradient stops.',
      ),
  }).describe('A gradient'),
).and(BasePaintSchema)

export type GradientPaintSchema = typeof GradientPaintSchema.infer

export const ImageFiltersSchema = type({
  'exposure?': 'number',
  'contrast?': 'number',
  'saturation?': 'number',
  'temperature?': 'number',
  'tint?': 'number',
  'highlights?': 'number',
  'shadows?': 'number',
}).describe('Image filters to apply to the node.')

export type ImageFiltersSchema = typeof ImageFiltersSchema.infer

export const ImagePaintSchema = type(
  type({
    type: type("'IMAGE'").describe(
      'The string literal "IMAGE" representing the paint\'s type. Always check the `type` before reading other properties.',
    ),
    scaleMode: type("'FILL' | 'FIT' | 'TILE' | 'STRETCH'").describe('Image scaling mode.'),
    imageRef: type('string').describe(
      'A reference to an image embedded in this node. To download the image using this reference, use the `GET file images` endpoint to retrieve the mapping from image references to image URLs.',
    ),
    'imageTransform?': TransformSchema.describe(
      'Affine transform applied to the image, only present if `scaleMode` is `STRETCH`',
    ),
    'scalingFactor?': type('number').describe(
      'Amount image is scaled by in tiling, only present if scaleMode is `TILE`.',
    ),
    'filters?': ImageFiltersSchema.describe(
      'Defines what image filters have been applied to this paint, if any. If this property is not defined, no filters have been applied.',
    ),
    'rotation?': type('number').describe('Image rotation, in degrees.'),
    'gifRef?': type('string').describe(
      'A reference to an animated GIF embedded in this node. To download the image using this reference, use the `GET file images` endpoint to retrieve the mapping from image references to image URLs.',
    ),
  }).describe('An image'),
).and(BasePaintSchema)

export type ImagePaintSchema = typeof ImagePaintSchema.infer

export const PatternPaintSchema = type(
  type({
    type: type("'PATTERN'").describe(
      'The string literal "PATTERN" representing the paint\'s type. Always check the `type` before reading other properties.',
    ),
    sourceNodeId: type('string').describe('The node id of the source node for the pattern'),
    tileType: type("'RECTANGULAR' | 'HORIZONTAL_HEXAGONAL' | 'VERTICAL_HEXAGONAL'").describe(
      'The tile type for the pattern',
    ),
    scalingFactor: type('number').describe('The scaling factor for the pattern'),
    spacing: VectorSchema.describe('The spacing for the pattern'),
    horizontalAlignment: type("'START' | 'CENTER' | 'END'").describe(
      'The horizontal alignment for the pattern',
    ),
    verticalAlignment: type("'START' | 'CENTER' | 'END'").describe(
      'The vertical alignment for the pattern',
    ),
  }).describe('A pattern'),
).and(BasePaintSchema)

export type PatternPaintSchema = typeof PatternPaintSchema.infer

export const PaintSchema = type(
  type(type(SolidPaintSchema).or(GradientPaintSchema)).or(ImagePaintSchema),
).or(PatternPaintSchema)

export type PaintSchema = typeof PaintSchema.infer

export const MinimalFillsTraitSchema = type({
  fills: type(PaintSchema).array().describe('An array of fill paints applied to the node.'),
  'styles?': type({ '[string]': 'string' }).describe(
    'A mapping of a StyleType to style ID (see Style) of styles present on this node. The style ID can be used to look up more information about the style in the top-level styles field.',
  ),
})

export type MinimalFillsTraitSchema = typeof MinimalFillsTraitSchema.infer

export const MinimalStrokesTraitSchema = type({
  'strokes?': type(PaintSchema).array().describe('An array of stroke paints applied to the node.'),
  'strokeWeight?': type('number').describe('The weight of strokes on the node.'),
  'strokeAlign?': type("'INSIDE' | 'OUTSIDE' | 'CENTER'").describe(
    'Position of stroke relative to vector outline, as a string enum\n\n- `INSIDE`: stroke drawn inside the shape boundary\n- `OUTSIDE`: stroke drawn outside the shape boundary\n- `CENTER`: stroke drawn centered along the shape boundary',
  ),
  'strokeJoin?': type("'MITER' | 'BEVEL' | 'ROUND'").describe(
    'A string enum with value of "MITER", "BEVEL", or "ROUND", describing how corners in vector paths are rendered.',
  ),
  'strokeDashes?': type('number[]').describe(
    'An array of floating point numbers describing the pattern of dash length and gap lengths that the vector stroke will use when drawn.\n\nFor example a value of [1, 2] indicates that the stroke will be drawn with a dash of length 1 followed by a gap of length 2, repeated.',
  ),
})

export type MinimalStrokesTraitSchema = typeof MinimalStrokesTraitSchema.infer

export const PaintOverrideSchema = type({
  'fills?': type(PaintSchema).array().describe('Paints applied to characters.'),
  'inheritFillStyleId?': type('string').describe(
    'ID of style node, if any, that this inherits fill data from.',
  ),
}).describe('Paint metadata to override default paints.')

export type PaintOverrideSchema = typeof PaintOverrideSchema.infer

export const PathSchema = type({
  path: type('string').describe('A series of path commands that encodes how to draw the path.'),
  windingRule: type("'NONZERO' | 'EVENODD'").describe(
    'The winding rule for the path (same as in SVGs). This determines whether a given point in space is inside or outside the path.',
  ),
  'overrideID?': type('number').describe(
    'If there is a per-region fill, this refers to an ID in the `fillOverrideTable`.',
  ),
}).describe('Defines a single path')

export type PathSchema = typeof PathSchema.infer

export const HasGeometryTraitSchema = type(
  type(MinimalFillsTraitSchema).and(MinimalStrokesTraitSchema),
).and(
  type({
    'fillOverrideTable?': type({ '[string]': type(PaintOverrideSchema).or('null') }).describe(
      'Map from ID to PaintOverride for looking up fill overrides. To see which regions are overridden, you must use the `geometry=paths` option. Each path returned may have an `overrideID` which maps to this table.',
    ),
    'fillGeometry?': type(PathSchema)
      .array()
      .describe(
        'Only specified if parameter `geometry=paths` is used. An array of paths representing the object fill.',
      ),
    'strokeGeometry?': type(PathSchema)
      .array()
      .describe(
        'Only specified if parameter `geometry=paths` is used. An array of paths representing the object stroke.',
      ),
    'strokeCap?': type(
      "'NONE' | 'ROUND' | 'SQUARE' | 'LINE_ARROW' | 'TRIANGLE_ARROW' | 'DIAMOND_FILLED' | 'CIRCLE_FILLED' | 'TRIANGLE_FILLED' | 'WASHI_TAPE_1' | 'WASHI_TAPE_2' | 'WASHI_TAPE_3' | 'WASHI_TAPE_4' | 'WASHI_TAPE_5' | 'WASHI_TAPE_6'",
    ).describe('A string enum describing the end caps of vector paths.'),
    'strokeMiterAngle?': type('number').describe(
      'Only valid if `strokeJoin` is "MITER". The corner angle, in degrees, below which `strokeJoin` will be set to "BEVEL" to avoid super sharp corners. By default this is 28.96 degrees.',
    ),
  }),
)

export type HasGeometryTraitSchema = typeof HasGeometryTraitSchema.infer

export const ConstraintSchema = type({
  type: type("'SCALE' | 'WIDTH' | 'HEIGHT'").describe(
    'Type of constraint to apply:\n\n- `SCALE`: Scale by `value`.\n- `WIDTH`: Scale proportionally and set width to `value`.\n- `HEIGHT`: Scale proportionally and set height to `value`.',
  ),
  value: type('number').describe('See type property for effect of this field.'),
}).describe('Sizing constraint for exports.')

export type ConstraintSchema = typeof ConstraintSchema.infer

export const ExportSettingSchema = type({
  suffix: 'string',
  format: "'JPG' | 'PNG' | 'SVG' | 'PDF'",
  constraint: ConstraintSchema,
}).describe('An export setting.')

export type ExportSettingSchema = typeof ExportSettingSchema.infer

export const HasExportSettingsTraitSchema = type({
  'exportSettings?': type(ExportSettingSchema)
    .array()
    .describe('An array of export settings representing images to export from the node.'),
})

export type HasExportSettingsTraitSchema = typeof HasExportSettingsTraitSchema.infer

export const BaseShadowEffectSchema = type({
  color: RGBASchema.describe('The color of the shadow'),
  blendMode: BlendModeSchema.describe('Blend mode of the shadow'),
  offset: VectorSchema.describe('How far the shadow is projected in the x and y directions'),
  radius: type('number >= 0').describe('Radius of the blur effect (applies to shadows as well)'),
  'spread?': type('number').describe(
    'The distance by which to expand (or contract) the shadow.\n\nFor drop shadows, a positive `spread` value creates a shadow larger than the node, whereas a negative value creates a shadow smaller than the node.\n\nFor inner shadows, a positive `spread` value contracts the shadow. Spread values are only accepted on rectangles and ellipses, or on frames, components, and instances with visible fill paints and `clipsContent` enabled. When left unspecified, the default value is 0.',
  ),
  visible: type('boolean').describe('Whether this shadow is visible.'),
  'boundVariables?': type({
    'radius?': VariableAliasSchema,
    'spread?': VariableAliasSchema,
    'color?': VariableAliasSchema,
    'offsetX?': VariableAliasSchema,
    'offsetY?': VariableAliasSchema,
  }).describe('The variables bound to a particular field on this shadow effect'),
}).describe('Base properties shared by all shadow effects')

export type BaseShadowEffectSchema = typeof BaseShadowEffectSchema.infer

export const DropShadowEffectSchema = type(
  type({
    type: type("'DROP_SHADOW'").describe(
      "A string literal representing the effect's type. Always check the type before reading other properties.",
    ),
    showShadowBehindNode: type('boolean').describe(
      'Whether to show the shadow behind translucent or transparent pixels',
    ),
  }).describe('A drop shadow effect'),
).and(BaseShadowEffectSchema)

export type DropShadowEffectSchema = typeof DropShadowEffectSchema.infer

export const InnerShadowEffectSchema = type(
  type({
    'type?': type("'INNER_SHADOW'").describe(
      "A string literal representing the effect's type. Always check the type before reading other properties.",
    ),
  }).describe('An inner shadow effect'),
).and(BaseShadowEffectSchema)

export type InnerShadowEffectSchema = typeof InnerShadowEffectSchema.infer

export const BaseBlurEffectSchema = type({
  type: type("'LAYER_BLUR' | 'BACKGROUND_BLUR'").describe(
    "A string literal representing the effect's type. Always check the type before reading other properties.",
  ),
  visible: type('boolean').describe('Whether this blur is active.'),
  radius: type('number >= 0').describe('Radius of the blur effect'),
  'boundVariables?': type({ 'radius?': VariableAliasSchema }).describe(
    'The variables bound to a particular field on this blur effect',
  ),
}).describe('Base properties shared by all blur effects')

export type BaseBlurEffectSchema = typeof BaseBlurEffectSchema.infer

export const NormalBlurEffectSchema = type(
  type({
    'blurType?': type("'NORMAL'").describe(
      "The string literal 'NORMAL' representing the blur type. Always check the blurType before reading other properties.",
    ),
  }).describe('A normal blur effect'),
).and(BaseBlurEffectSchema)

export type NormalBlurEffectSchema = typeof NormalBlurEffectSchema.infer

export const ProgressiveBlurEffectSchema = type(
  type({
    blurType: type("'PROGRESSIVE'").describe(
      "The string literal 'PROGRESSIVE' representing the blur type. Always check the blurType before reading other properties.",
    ),
    startRadius: type('number').describe('The starting radius of the progressive blur'),
    startOffset: VectorSchema.describe('The starting offset of the progressive blur'),
    endOffset: VectorSchema.describe('The ending offset of the progressive blur'),
  }).describe('A progressive blur effect'),
).and(BaseBlurEffectSchema)

export type ProgressiveBlurEffectSchema = typeof ProgressiveBlurEffectSchema.infer

export const BlurEffectSchema = type(NormalBlurEffectSchema).or(ProgressiveBlurEffectSchema)

export type BlurEffectSchema = typeof BlurEffectSchema.infer

export const TextureEffectSchema = type({
  type: type("'TEXTURE'").describe(
    "The string literal 'TEXTURE' representing the effect's type. Always check the type before reading other properties.",
  ),
  visible: type('boolean').describe('Whether the texture effect is visible.'),
  noiseSize: type('number').describe('The size of the texture effect'),
  radius: type('number').describe('The radius of the texture effect'),
  clipToShape: type('boolean').describe('Whether the texture is clipped to the shape'),
}).describe('A texture effect')

export type TextureEffectSchema = typeof TextureEffectSchema.infer

export const BaseNoiseEffectSchema = type({
  type: type("'NOISE'").describe(
    "The string literal 'NOISE' representing the effect's type. Always check the type before reading other properties.",
  ),
  color: RGBASchema.describe('The color of the noise effect'),
  visible: type('boolean').describe('Whether the noise effect is visible.'),
  blendMode: BlendModeSchema.describe('Blend mode of the noise effect'),
  noiseSize: type('number').describe('The size of the noise effect'),
  density: type('number').describe('The density of the noise effect'),
}).describe('A noise effect')

export type BaseNoiseEffectSchema = typeof BaseNoiseEffectSchema.infer

export const MonotoneNoiseEffectSchema = type(
  type({
    noiseType: type("'MONOTONE'").describe(
      "The string literal 'MONOTONE' representing the noise type.",
    ),
  }).describe('A monotone noise effect'),
).and(BaseNoiseEffectSchema)

export type MonotoneNoiseEffectSchema = typeof MonotoneNoiseEffectSchema.infer

export const MultitoneNoiseEffectSchema = type(
  type({
    noiseType: type("'MULTITONE'").describe(
      "The string literal 'MULTITONE' representing the noise type.",
    ),
    opacity: type('number').describe('The opacity of the noise effect'),
  }).describe('A multitone noise effect'),
).and(BaseNoiseEffectSchema)

export type MultitoneNoiseEffectSchema = typeof MultitoneNoiseEffectSchema.infer

export const DuotoneNoiseEffectSchema = type(
  type({
    noiseType: type("'DUOTONE'").describe(
      "The string literal 'DUOTONE' representing the noise type.",
    ),
    secondaryColor: RGBASchema.describe('The secondary color of the noise effect'),
  }).describe('A duotone noise effect'),
).and(BaseNoiseEffectSchema)

export type DuotoneNoiseEffectSchema = typeof DuotoneNoiseEffectSchema.infer

export const NoiseEffectSchema = type(
  type(MonotoneNoiseEffectSchema).or(MultitoneNoiseEffectSchema),
).or(DuotoneNoiseEffectSchema)

export type NoiseEffectSchema = typeof NoiseEffectSchema.infer

export const EffectSchema = type(
  type(
    type(
      type(type(DropShadowEffectSchema).and({ type: "'DROP_SHADOW'" })).or(
        type(InnerShadowEffectSchema).and({ type: "'INNER_SHADOW'" }),
      ),
    ).or(type(BlurEffectSchema).and({ type: "'LAYER_BLUR' | 'BACKGROUND_BLUR'" })),
  ).or(type(TextureEffectSchema).and({ type: "'TEXTURE'" })),
).or(type(NoiseEffectSchema).and({ type: "'NOISE'" }))

export type EffectSchema = typeof EffectSchema.infer

export const HasEffectsTraitSchema = type({
  effects: type(EffectSchema)
    .array()
    .describe('An array of effects attached to this node (see effects section for more details)'),
})

export type HasEffectsTraitSchema = typeof HasEffectsTraitSchema.infer

export const HasMaskTraitSchema = type({
  'isMask?': type('boolean').describe('Does this node mask sibling nodes in front of it?'),
  'maskType?': type("'ALPHA' | 'VECTOR' | 'LUMINANCE'").describe(
    "If this layer is a mask, this property describes the operation used to mask the layer's siblings. The value may be one of the following:\n\n- ALPHA: the mask node's alpha channel will be used to determine the opacity of each pixel in the masked result.\n- VECTOR: if the mask node has visible fill paints, every pixel inside the node's fill regions will be fully visible in the masked result. If the mask has visible stroke paints, every pixel inside the node's stroke regions will be fully visible in the masked result.\n- LUMINANCE: the luminance value of each pixel of the mask node will be used to determine the opacity of that pixel in the masked result.",
  ),
  'isMaskOutline?': type('boolean').describe(
    'True if maskType is VECTOR. This field is deprecated; use maskType instead.',
  ),
})

export type HasMaskTraitSchema = typeof HasMaskTraitSchema.infer

export const EasingTypeSchema = type(
  "'EASE_IN' | 'EASE_OUT' | 'EASE_IN_AND_OUT' | 'LINEAR' | 'EASE_IN_BACK' | 'EASE_OUT_BACK' | 'EASE_IN_AND_OUT_BACK' | 'CUSTOM_CUBIC_BEZIER' | 'GENTLE' | 'QUICK' | 'BOUNCY' | 'SLOW' | 'CUSTOM_SPRING'",
).describe(
  "This type is a string enum with the following possible values:\n\n- `EASE_IN`: Ease in with an animation curve similar to CSS ease-in.\n- `EASE_OUT`: Ease out with an animation curve similar to CSS ease-out.\n- `EASE_IN_AND_OUT`: Ease in and then out with an animation curve similar to CSS ease-in-out.\n- `LINEAR`: No easing, similar to CSS linear.\n- `EASE_IN_BACK`: Ease in with an animation curve that moves past the initial keyframe's value and then accelerates as it reaches the end.\n- `EASE_OUT_BACK`: Ease out with an animation curve that starts fast, then slows and goes past the ending keyframe's value.\n- `EASE_IN_AND_OUT_BACK`: Ease in and then out with an animation curve that overshoots the initial keyframe's value, then accelerates quickly before it slows and overshoots the ending keyframes value.\n- `CUSTOM_CUBIC_BEZIER`: User-defined cubic bezier curve.\n- `GENTLE`: Gentle animation similar to react-spring.\n- `QUICK`: Quick spring animation, great for toasts and notifications.\n- `BOUNCY`: Bouncy spring, for delightful animations like a heart bounce.\n- `SLOW`: Slow spring, useful as a steady, natural way to scale up fullscreen content.\n- `CUSTOM_SPRING`: User-defined spring animation.",
)

export type EasingTypeSchema = typeof EasingTypeSchema.infer

export const AfterTimeoutTriggerSchema = type({ type: "'AFTER_TIMEOUT'", timeout: 'number' })

export type AfterTimeoutTriggerSchema = typeof AfterTimeoutTriggerSchema.infer

export const OnKeyDownTriggerSchema = type({
  type: "'ON_KEY_DOWN'",
  device: "'KEYBOARD' | 'XBOX_ONE' | 'PS4' | 'SWITCH_PRO' | 'UNKNOWN_CONTROLLER'",
  keyCodes: 'number[]',
})

export type OnKeyDownTriggerSchema = typeof OnKeyDownTriggerSchema.infer

export const OnMediaHitTriggerSchema = type({ type: "'ON_MEDIA_HIT'", mediaHitTime: 'number' })

export type OnMediaHitTriggerSchema = typeof OnMediaHitTriggerSchema.infer

export const TriggerSchema = type(
  type(
    type(
      type(
        type(type({ type: "'ON_CLICK' | 'ON_HOVER' | 'ON_PRESS' | 'ON_DRAG'" })).or(
          AfterTimeoutTriggerSchema,
        ),
      ).or(
        type({
          type: "'MOUSE_ENTER' | 'MOUSE_LEAVE' | 'MOUSE_UP' | 'MOUSE_DOWN'",
          delay: 'number',
          'deprecatedVersion?': type('boolean').describe(
            'Whether this is a [deprecated version](https://help.figma.com/hc/en-us/articles/360040035834-Prototype-triggers#h_01HHN04REHJNP168R26P1CMP0A) of the trigger that was left unchanged for backwards compatibility.\nIf not present, the trigger is the latest version.',
          ),
        }),
      ),
    ).or(OnKeyDownTriggerSchema),
  ).or(OnMediaHitTriggerSchema),
)
  .or(type({ type: "'ON_MEDIA_END'" }))
  .describe(
    'The `"ON_HOVER"` and `"ON_PRESS"` trigger types revert the navigation when the trigger is finished (the result is temporary). \n`"MOUSE_ENTER"`, `"MOUSE_LEAVE"`, `"MOUSE_UP"` and `"MOUSE_DOWN"` are permanent, one-way navigation.\nThe `delay` parameter requires the trigger to be held for a certain duration of time before the action occurs.\nBoth `timeout` and `delay` values are in milliseconds.\nThe `"ON_MEDIA_HIT"` and `"ON_MEDIA_END"` trigger types can only trigger from a video. \nThey fire when a video reaches a certain time or ends. The `timestamp` value is in seconds.',
  )

export type TriggerSchema = typeof TriggerSchema.infer

export const OpenURLActionSchema = type({ type: "'URL'", url: 'string' }).describe(
  'An action that opens a URL.',
)

export type OpenURLActionSchema = typeof OpenURLActionSchema.infer

export const UpdateMediaRuntimeActionSchema = type(
  type(
    type({
      type: "'UPDATE_MEDIA_RUNTIME'",
      destinationId: 'string | null',
      mediaAction:
        "'PLAY' | 'PAUSE' | 'TOGGLE_PLAY_PAUSE' | 'MUTE' | 'UNMUTE' | 'TOGGLE_MUTE_UNMUTE'",
    }).describe(
      'An action that updates the runtime of a media node by playing, pausing, toggling play/pause, \nmuting, unmuting, or toggling mute/unmute.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.',
    ),
  ).or(
    type({
      type: "'UPDATE_MEDIA_RUNTIME'",
      'destinationId?': 'string | null',
      mediaAction: "'SKIP_FORWARD' | 'SKIP_BACKWARD'",
      amountToSkip: 'number',
    }).describe(
      'An action that updates the runtime of a media node by skipping forward or backward.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.\n\nThe `amountToSkip` is the amount of time to skip in seconds.',
    ),
  ),
)
  .or(
    type({
      type: "'UPDATE_MEDIA_RUNTIME'",
      'destinationId?': 'string | null',
      mediaAction: "'SKIP_TO'",
      newTimestamp: 'number',
    }).describe(
      'An action that updates the runtime of a media node by skipping to a specific time.\n\nThe `destinationId` is the node ID of the media node to update. If `destinationId` is `null`, the action will \nupdate the media node that contains the action.\n\nThe `mediaAction` is the action to perform on the media node.\n\nThe `newTimestamp` is the new time to skip to in seconds.',
    ),
  )
  .describe(
    'An action that affects a video node in the Figma viewer. For example, to play, pause, or skip.',
  )

export type UpdateMediaRuntimeActionSchema = typeof UpdateMediaRuntimeActionSchema.infer

export const VariableDataTypeSchema = type(
  "'BOOLEAN' | 'FLOAT' | 'STRING' | 'COLOR' | 'VARIABLE_ALIAS' | 'EXPRESSION'",
).describe('Defines the types of data a VariableData object can hold')

export type VariableDataTypeSchema = typeof VariableDataTypeSchema.infer

export const VariableResolvedDataTypeSchema = type(
  "'BOOLEAN' | 'FLOAT' | 'STRING' | 'COLOR'",
).describe('Defines the types of data a VariableData object can eventually equal')

export type VariableResolvedDataTypeSchema = typeof VariableResolvedDataTypeSchema.infer

export const RGBSchema = type({
  r: type('number >= 0 & number <= 1').describe('Red channel value, between 0 and 1.'),
  g: type('number >= 0 & number <= 1').describe('Green channel value, between 0 and 1.'),
  b: type('number >= 0 & number <= 1').describe('Blue channel value, between 0 and 1.'),
}).describe('An RGB color')

export type RGBSchema = typeof RGBSchema.infer

export const ExpressionFunctionSchema = type(
  "'ADDITION' | 'SUBTRACTION' | 'MULTIPLICATION' | 'DIVISION' | 'EQUALS' | 'NOT_EQUAL' | 'LESS_THAN' | 'LESS_THAN_OR_EQUAL' | 'GREATER_THAN' | 'GREATER_THAN_OR_EQUAL' | 'AND' | 'OR' | 'VAR_MODE_LOOKUP' | 'NEGATE' | 'NOT'",
).describe('Defines the list of operators available to use in an Expression.')

export type ExpressionFunctionSchema = typeof ExpressionFunctionSchema.infer

export const VariableDataSchema = scope({
  VariableDataTypeSchema: VariableDataTypeSchema,
  VariableResolvedDataTypeSchema: VariableResolvedDataTypeSchema,
  RGBSchema: RGBSchema,
  RGBASchema: RGBASchema,
  VariableAliasSchema: VariableAliasSchema,
  ExpressionFunctionSchema: ExpressionFunctionSchema,
  VariableDataSchema: [
    {
      'type?': 'VariableDataTypeSchema',
      'resolvedType?': 'VariableResolvedDataTypeSchema',
      'value?':
        'boolean | number | string | RGBSchema | RGBASchema | VariableAliasSchema | ExpressionSchema',
    },
    '@',
    'A value to set a variable to during prototyping.',
  ],
  ExpressionSchema: [
    { expressionFunction: 'ExpressionFunctionSchema', expressionArguments: 'VariableDataSchema[]' },
    '@',
    'Defines the [Expression](https://help.figma.com/hc/en-us/articles/15253194385943) object, which contains a list of `VariableData` objects strung together by operators (`ExpressionFunction`).',
  ],
}).export().VariableDataSchema

export type VariableDataSchema = typeof VariableDataSchema.infer

export const ExpressionSchema = scope({
  VariableDataTypeSchema: VariableDataTypeSchema,
  VariableResolvedDataTypeSchema: VariableResolvedDataTypeSchema,
  RGBSchema: RGBSchema,
  RGBASchema: RGBASchema,
  VariableAliasSchema: VariableAliasSchema,
  ExpressionFunctionSchema: ExpressionFunctionSchema,
  VariableDataSchema: [
    {
      'type?': 'VariableDataTypeSchema',
      'resolvedType?': 'VariableResolvedDataTypeSchema',
      'value?':
        'boolean | number | string | RGBSchema | RGBASchema | VariableAliasSchema | ExpressionSchema',
    },
    '@',
    'A value to set a variable to during prototyping.',
  ],
  ExpressionSchema: [
    { expressionFunction: 'ExpressionFunctionSchema', expressionArguments: 'VariableDataSchema[]' },
    '@',
    'Defines the [Expression](https://help.figma.com/hc/en-us/articles/15253194385943) object, which contains a list of `VariableData` objects strung together by operators (`ExpressionFunction`).',
  ],
}).export().ExpressionSchema

export type ExpressionSchema = typeof ExpressionSchema.infer

export const SetVariableActionSchema = type({
  type: "'SET_VARIABLE'",
  variableId: 'string | null',
  'variableValue?': VariableDataSchema,
}).describe('Sets a variable to a specific value.')

export type SetVariableActionSchema = typeof SetVariableActionSchema.infer

export const SetVariableModeActionSchema = type({
  type: "'SET_VARIABLE_MODE'",
  'variableCollectionId?': 'string | null',
  'variableModeId?': 'string | null',
  variableId: 'unknown',
  variableMode: 'unknown',
}).describe('Sets a variable to a specific mode.')

export type SetVariableModeActionSchema = typeof SetVariableModeActionSchema.infer

export const NavigationSchema = type(
  "'NAVIGATE' | 'SWAP' | 'OVERLAY' | 'SCROLL_TO' | 'CHANGE_TO'",
).describe(
  'The method of navigation. The possible values are:\n- `"NAVIGATE"`: Replaces the current screen with the destination, also closing all overlays.\n- `"OVERLAY"`: Opens the destination as an overlay on the current screen.\n- `"SWAP"`: On an overlay, replaces the current (topmost) overlay with the destination. On a top-level frame, \n  behaves the same as `"NAVIGATE"` except that no entry is added to the navigation history.\n- `"SCROLL_TO"`: Scrolls to the destination on the current screen.\n- `"CHANGE_TO"`: Changes the closest ancestor instance of source node to the specified variant.',
)

export type NavigationSchema = typeof NavigationSchema.infer

export const EasingSchema = type({
  type: EasingTypeSchema.describe('The type of easing curve.'),
  'easingFunctionCubicBezier?': type({
    x1: type('number').describe('The x component of the first control point.'),
    y1: type('number').describe('The y component of the first control point.'),
    x2: type('number').describe('The x component of the second control point.'),
    y2: type('number').describe('The y component of the second control point.'),
  }).describe('A cubic bezier curve that defines the easing.'),
  'easingFunctionSpring?': type({
    mass: 'number',
    stiffness: 'number',
    damping: 'number',
  }).describe('A spring function that defines the easing.'),
}).describe('Describes an easing curve.')

export type EasingSchema = typeof EasingSchema.infer

export const SimpleTransitionSchema = type({
  type: "'DISSOLVE' | 'SMART_ANIMATE' | 'SCROLL_ANIMATE'",
  duration: type('number').describe('The duration of the transition in milliseconds.'),
  easing: EasingSchema.describe('The easing curve of the transition.'),
}).describe('Describes an animation used when navigating in a prototype.')

export type SimpleTransitionSchema = typeof SimpleTransitionSchema.infer

export const DirectionalTransitionSchema = type({
  type: "'MOVE_IN' | 'MOVE_OUT' | 'PUSH' | 'SLIDE_IN' | 'SLIDE_OUT'",
  direction: "'LEFT' | 'RIGHT' | 'TOP' | 'BOTTOM'",
  duration: type('number').describe('The duration of the transition in milliseconds.'),
  easing: EasingSchema.describe('The easing curve of the transition.'),
  'matchLayers?': type('boolean').describe(
    'When the transition `type` is `"SMART_ANIMATE"` or when `matchLayers` is `true`, then the transition will be performed using smart animate, which attempts to match corresponding layers an interpolate other properties during the animation.',
  ),
}).describe('Describes an animation used when navigating in a prototype.')

export type DirectionalTransitionSchema = typeof DirectionalTransitionSchema.infer

export const TransitionSchema = type(SimpleTransitionSchema).or(DirectionalTransitionSchema)

export type TransitionSchema = typeof TransitionSchema.infer

export const NodeActionSchema = type({
  type: "'NODE'",
  destinationId: 'string | null',
  navigation: NavigationSchema,
  transition: type(TransitionSchema).or('null'),
  'preserveScrollPosition?': type('boolean').describe(
    'Whether the scroll offsets of any scrollable elements in the current screen or overlay are preserved when navigating to the destination. This is applicable only if the layout of both the current frame and its destination are the same.',
  ),
  'overlayRelativePosition?': VectorSchema.describe(
    'Applicable only when `navigation` is `"OVERLAY"` and the destination is a frame with `overlayPosition` equal to `"MANUAL"`. This value represents the offset by which the overlay is opened relative to this node.',
  ),
  'resetVideoPosition?': type('boolean').describe(
    'When true, all videos within the destination frame will reset their memorized playback position to 00:00 before starting to play.',
  ),
  'resetScrollPosition?': type('boolean').describe(
    'Whether the scroll offsets of any scrollable elements in the current screen or overlay reset when navigating to the destination. This is applicable only if the layout of both the current frame and its destination are the same.',
  ),
  'resetInteractiveComponents?': type('boolean').describe(
    'Whether the state of any interactive components in the current screen or overlay reset when navigating to the destination. This is applicable if there are interactive components in the destination frame.',
  ),
}).describe('An action that navigates to a specific node in the Figma viewer.')

export type NodeActionSchema = typeof NodeActionSchema.infer

export const ActionSchema = scope({
  OpenURLActionSchema: OpenURLActionSchema,
  UpdateMediaRuntimeActionSchema: UpdateMediaRuntimeActionSchema,
  SetVariableActionSchema: SetVariableActionSchema,
  SetVariableModeActionSchema: SetVariableModeActionSchema,
  NodeActionSchema: NodeActionSchema,
  VariableDataSchema: VariableDataSchema,
  ConditionalBlockSchema: [
    { 'condition?': 'VariableDataSchema', actions: 'ActionSchema[]' },
    '@',
    'Either the if or else conditional blocks. The if block contains a condition to check. If that condition is met then it will run those list of actions, else it will run the actions in the else block.',
  ],
  ConditionalActionSchema: [
    { type: "'CONDITIONAL'", conditionalBlocks: 'ConditionalBlockSchema[]' },
    '@',
    'Checks if a condition is met before performing certain actions by using an if/else conditional statement.',
  ],
  ActionSchema: [
    [
      [
        [
          [
            [
              [{ type: "'BACK' | 'CLOSE'" }, '|', 'OpenURLActionSchema'],
              '|',
              'UpdateMediaRuntimeActionSchema',
            ],
            '|',
            'SetVariableActionSchema',
          ],
          '|',
          'SetVariableModeActionSchema',
        ],
        '|',
        'ConditionalActionSchema',
      ],
      '|',
      'NodeActionSchema',
    ],
    '@',
    'An action that is performed when a trigger is activated.',
  ],
}).export().ActionSchema

export type ActionSchema = typeof ActionSchema.infer

export const ConditionalActionSchema = scope({
  OpenURLActionSchema: OpenURLActionSchema,
  UpdateMediaRuntimeActionSchema: UpdateMediaRuntimeActionSchema,
  SetVariableActionSchema: SetVariableActionSchema,
  SetVariableModeActionSchema: SetVariableModeActionSchema,
  NodeActionSchema: NodeActionSchema,
  VariableDataSchema: VariableDataSchema,
  ConditionalBlockSchema: [
    { 'condition?': 'VariableDataSchema', actions: 'ActionSchema[]' },
    '@',
    'Either the if or else conditional blocks. The if block contains a condition to check. If that condition is met then it will run those list of actions, else it will run the actions in the else block.',
  ],
  ConditionalActionSchema: [
    { type: "'CONDITIONAL'", conditionalBlocks: 'ConditionalBlockSchema[]' },
    '@',
    'Checks if a condition is met before performing certain actions by using an if/else conditional statement.',
  ],
  ActionSchema: [
    [
      [
        [
          [
            [
              [{ type: "'BACK' | 'CLOSE'" }, '|', 'OpenURLActionSchema'],
              '|',
              'UpdateMediaRuntimeActionSchema',
            ],
            '|',
            'SetVariableActionSchema',
          ],
          '|',
          'SetVariableModeActionSchema',
        ],
        '|',
        'ConditionalActionSchema',
      ],
      '|',
      'NodeActionSchema',
    ],
    '@',
    'An action that is performed when a trigger is activated.',
  ],
}).export().ConditionalActionSchema

export type ConditionalActionSchema = typeof ConditionalActionSchema.infer

export const ConditionalBlockSchema = scope({
  OpenURLActionSchema: OpenURLActionSchema,
  UpdateMediaRuntimeActionSchema: UpdateMediaRuntimeActionSchema,
  SetVariableActionSchema: SetVariableActionSchema,
  SetVariableModeActionSchema: SetVariableModeActionSchema,
  NodeActionSchema: NodeActionSchema,
  VariableDataSchema: VariableDataSchema,
  ConditionalBlockSchema: [
    { 'condition?': 'VariableDataSchema', actions: 'ActionSchema[]' },
    '@',
    'Either the if or else conditional blocks. The if block contains a condition to check. If that condition is met then it will run those list of actions, else it will run the actions in the else block.',
  ],
  ConditionalActionSchema: [
    { type: "'CONDITIONAL'", conditionalBlocks: 'ConditionalBlockSchema[]' },
    '@',
    'Checks if a condition is met before performing certain actions by using an if/else conditional statement.',
  ],
  ActionSchema: [
    [
      [
        [
          [
            [
              [{ type: "'BACK' | 'CLOSE'" }, '|', 'OpenURLActionSchema'],
              '|',
              'UpdateMediaRuntimeActionSchema',
            ],
            '|',
            'SetVariableActionSchema',
          ],
          '|',
          'SetVariableModeActionSchema',
        ],
        '|',
        'ConditionalActionSchema',
      ],
      '|',
      'NodeActionSchema',
    ],
    '@',
    'An action that is performed when a trigger is activated.',
  ],
}).export().ConditionalBlockSchema

export type ConditionalBlockSchema = typeof ConditionalBlockSchema.infer

export const InteractionSchema = type({
  trigger: type(TriggerSchema)
    .or('null')
    .describe('The user event that initiates the interaction.'),
  'actions?': type(ActionSchema)
    .array()
    .describe('The actions that are performed when the trigger is activated.'),
}).describe('An interaction in the Figma viewer, containing a trigger and one or more actions.')

export type InteractionSchema = typeof InteractionSchema.infer

export const TransitionSourceTraitSchema = type({
  'transitionNodeID?': type('string').describe('Node ID of node to transition to in prototyping'),
  'transitionDuration?': type('number').describe(
    'The duration of the prototyping transition on this node (in milliseconds). This will override the default transition duration on the prototype, for this node.',
  ),
  'transitionEasing?': EasingTypeSchema.describe(
    'The easing curve used in the prototyping transition on this node.',
  ),
  'interactions?': type(
    InteractionSchema.describe(
      'An array of the interactions on this node, each containing a trigger and one or more actions.',
    ),
  ).array(),
})

export type TransitionSourceTraitSchema = typeof TransitionSourceTraitSchema.infer

export const LayoutGridSchema = type({
  pattern: type("'COLUMNS' | 'ROWS' | 'GRID'").describe(
    'Orientation of the grid as a string enum\n\n- `COLUMNS`: Vertical grid\n- `ROWS`: Horizontal grid\n- `GRID`: Square grid',
  ),
  sectionSize: type('number').describe(
    'Width of column grid or height of row grid or square grid spacing.',
  ),
  visible: type('boolean').describe('Is the grid currently visible?'),
  color: RGBASchema.describe('Color of the grid'),
  alignment: type("'MIN' | 'MAX' | 'STRETCH' | 'CENTER'").describe(
    'Positioning of grid as a string enum\n\n- `MIN`: Grid starts at the left or top of the frame\n- `MAX`: Grid starts at the right or bottom of the frame\n- `STRETCH`: Grid is stretched to fit the frame\n- `CENTER`: Grid is center aligned',
  ),
  gutterSize: type('number').describe('Spacing in between columns and rows'),
  offset: type('number').describe('Spacing before the first column or row'),
  count: type('number').describe('Number of columns or rows'),
  'boundVariables?': type({
    'gutterSize?': VariableAliasSchema,
    'numSections?': VariableAliasSchema,
    'sectionSize?': VariableAliasSchema,
    'offset?': VariableAliasSchema,
  }).describe('The variables bound to a particular field on this layout grid'),
}).describe('Guides to align and place objects within a frames.')

export type LayoutGridSchema = typeof LayoutGridSchema.infer

export const HasFramePropertiesTraitSchema = type({
  clipsContent: type('boolean').describe(
    'Whether or not this node clip content outside of its bounds',
  ),
  'background?': type(PaintSchema)
    .array()
    .describe(
      'Background of the node. This is deprecated, as backgrounds for frames are now in the `fills` field.',
    ),
  'backgroundColor?': RGBASchema.describe(
    'Background color of the node. This is deprecated, as frames now support more than a solid color as a background. Please use the `fills` field instead.',
  ),
  'layoutGrids?': type(LayoutGridSchema)
    .array()
    .describe(
      'An array of layout grids attached to this node (see layout grids section for more details). GROUP nodes do not have this attribute',
    ),
  'overflowDirection?': type(
    "'HORIZONTAL_SCROLLING' | 'VERTICAL_SCROLLING' | 'HORIZONTAL_AND_VERTICAL_SCROLLING' | 'NONE'",
  ).describe('Whether a node has primary axis scrolling, horizontal or vertical.'),
  'layoutMode?': type("'NONE' | 'HORIZONTAL' | 'VERTICAL' | 'GRID'").describe(
    'Whether this layer uses auto-layout to position its children.',
  ),
  'primaryAxisSizingMode?': type("'FIXED' | 'AUTO'").describe(
    'Whether the primary axis has a fixed length (determined by the user) or an automatic length (determined by the layout engine). This property is only applicable for auto-layout frames.',
  ),
  'counterAxisSizingMode?': type("'FIXED' | 'AUTO'").describe(
    'Whether the counter axis has a fixed length (determined by the user) or an automatic length (determined by the layout engine). This property is only applicable for auto-layout frames.',
  ),
  'primaryAxisAlignItems?': type("'MIN' | 'CENTER' | 'MAX' | 'SPACE_BETWEEN'").describe(
    "Determines how the auto-layout frame's children should be aligned in the primary axis direction. This property is only applicable for auto-layout frames.",
  ),
  'counterAxisAlignItems?': type("'MIN' | 'CENTER' | 'MAX' | 'BASELINE'").describe(
    "Determines how the auto-layout frame's children should be aligned in the counter axis direction. This property is only applicable for auto-layout frames.",
  ),
  'paddingLeft?': type('number').describe(
    'The padding between the left border of the frame and its children. This property is only applicable for auto-layout frames.',
  ),
  'paddingRight?': type('number').describe(
    'The padding between the right border of the frame and its children. This property is only applicable for auto-layout frames.',
  ),
  'paddingTop?': type('number').describe(
    'The padding between the top border of the frame and its children. This property is only applicable for auto-layout frames.',
  ),
  'paddingBottom?': type('number').describe(
    'The padding between the bottom border of the frame and its children. This property is only applicable for auto-layout frames.',
  ),
  'itemSpacing?': type('number').describe(
    'The distance between children of the frame. Can be negative. This property is only applicable for auto-layout frames.',
  ),
  'itemReverseZIndex?': type('boolean').describe(
    'Determines the canvas stacking order of layers in this frame. When true, the first layer will be draw on top. This property is only applicable for auto-layout frames.',
  ),
  'strokesIncludedInLayout?': type('boolean').describe(
    'Determines whether strokes are included in layout calculations. When true, auto-layout frames behave like css "box-sizing: border-box". This property is only applicable for auto-layout frames.',
  ),
  'layoutWrap?': type("'NO_WRAP' | 'WRAP'").describe(
    'Whether this auto-layout frame has wrapping enabled.',
  ),
  'counterAxisSpacing?': type('number').describe(
    'The distance between wrapped tracks of an auto-layout frame. This property is only applicable for auto-layout frames with `layoutWrap: "WRAP"`',
  ),
  'counterAxisAlignContent?': type("'AUTO' | 'SPACE_BETWEEN'").describe(
    'Determines how the auto-layout frame’s wrapped tracks should be aligned in the counter axis direction. This property is only applicable for auto-layout frames with `layoutWrap: "WRAP"`.',
  ),
})

export type HasFramePropertiesTraitSchema = typeof HasFramePropertiesTraitSchema.infer

export const CornerTraitSchema = type({
  'cornerRadius?': type('number').describe(
    'Radius of each corner if a single radius is set for all corners',
  ),
  'cornerSmoothing?': type('number').describe(
    'A value that lets you control how "smooth" the corners are. Ranges from 0 to 1. 0 is the default and means that the corner is perfectly circular. A value of 0.6 means the corner matches the iOS 7 "squircle" icon shape. Other values produce various other curves.',
  ),
  'rectangleCornerRadii?': type('number[]')
    .and(type('unknown[] == 4'))
    .describe(
      'Array of length 4 of the radius of each corner of the frame, starting in the top left and proceeding clockwise.\n\nValues are given in the order top-left, top-right, bottom-right, bottom-left.',
    ),
})

export type CornerTraitSchema = typeof CornerTraitSchema.infer

export const StrokeWeightsSchema = type({
  top: type('number').describe('The top stroke weight.'),
  right: type('number').describe('The right stroke weight.'),
  bottom: type('number').describe('The bottom stroke weight.'),
  left: type('number').describe('The left stroke weight.'),
}).describe('Individual stroke weights')

export type StrokeWeightsSchema = typeof StrokeWeightsSchema.infer

export const IndividualStrokesTraitSchema = type({
  'individualStrokeWeights?': StrokeWeightsSchema.describe(
    'An object including the top, bottom, left, and right stroke weights. Only returned if individual stroke weights are used.',
  ),
})

export type IndividualStrokesTraitSchema = typeof IndividualStrokesTraitSchema.infer

export const VariableWidthStrokesTraitSchema = type({})

export type VariableWidthStrokesTraitSchema = typeof VariableWidthStrokesTraitSchema.infer

export const ComplexStrokesTraitSchema = type({})

export type ComplexStrokesTraitSchema = typeof ComplexStrokesTraitSchema.infer

export const DevStatusTraitSchema = type({
  'devStatus?': type({
    type: "'NONE' | 'READY_FOR_DEV' | 'COMPLETED'",
    'description?': type('string').describe(
      'An optional field where the designer can add more information about the design and what has changed.',
    ),
  }).describe(
    'Represents whether or not a node has a particular handoff (or dev) status applied to it.',
  ),
})

export type DevStatusTraitSchema = typeof DevStatusTraitSchema.infer

export const AnnotationsTraitSchema = type({})

export type AnnotationsTraitSchema = typeof AnnotationsTraitSchema.infer

export const ComponentPropertyTypeSchema = type(
  "'BOOLEAN' | 'INSTANCE_SWAP' | 'TEXT' | 'VARIANT' | 'SLOT'",
).describe('Component property type.')

export type ComponentPropertyTypeSchema = typeof ComponentPropertyTypeSchema.infer

export const SlotContentIdSchema = type({
  guid: type({ sessionID: 'number.integer', localID: 'number.integer' }).describe(
    'Identifier for the slot content.',
  ),
}).describe('Identifier for the content of a slot component property.')

export type SlotContentIdSchema = typeof SlotContentIdSchema.infer

export const InstanceSwapPreferredValueSchema = type({
  type: type("'COMPONENT' | 'COMPONENT_SET'").describe('Type of node for this preferred value.'),
  key: type('string').describe('Key of this component or component set.'),
}).describe('Instance swap preferred value.')

export type InstanceSwapPreferredValueSchema = typeof InstanceSwapPreferredValueSchema.infer

export const SlotSettingsSchema = type({
  'stretchChildOnInsert?': type('boolean').describe(
    'Whether layers inserted into the slot fill its counter axis.',
  ),
  'displayEmptyByDefault?': type('boolean').describe('Whether an empty slot is shown by default.'),
  'minChildren?': type('number.integer >= 0 | null').describe(
    'Minimum number of children allowed in the slot. null means no minimum.',
  ),
  'maxChildren?': type('number.integer >= 0 | null').describe(
    'Maximum number of children allowed in the slot. null means no maximum.',
  ),
  'allowPreferredValuesOnly?': type('boolean').describe(
    'Whether slot contents are limited to preferred values.',
  ),
}).describe('Slot-specific configuration for a SLOT component property.')

export type SlotSettingsSchema = typeof SlotSettingsSchema.infer

export const ComponentPropertyDefinitionSchema = type({
  type: ComponentPropertyTypeSchema.describe('Type of this component property.'),
  defaultValue: type(type('boolean').or('string'))
    .or(SlotContentIdSchema)
    .describe('Initial value of this property for instances.'),
  'variantOptions?': type('string[]').describe(
    'All possible values for this property. Only exists on VARIANT properties.',
  ),
  'preferredValues?': type(InstanceSwapPreferredValueSchema)
    .array()
    .describe(
      'Preferred values for this property. Only applicable if type is `INSTANCE_SWAP` or `SLOT`.',
    ),
  'slotSettings?': SlotSettingsSchema.describe('Settings for a SLOT property.'),
}).describe('A property of a component.')

export type ComponentPropertyDefinitionSchema = typeof ComponentPropertyDefinitionSchema.infer

export const ComponentPropertiesTraitSchema = type({
  'componentPropertyDefinitions?': type({ '[string]': ComponentPropertyDefinitionSchema }).describe(
    'A mapping of name to `ComponentPropertyDefinition` for every component property on this component. Each property has a type, defaultValue, and other optional values.',
  ),
})

export type ComponentPropertiesTraitSchema = typeof ComponentPropertiesTraitSchema.infer

export const ConnectorEndpointSchema = type(
  type({
    'endpointNodeId?': type('string').describe('Node ID that this endpoint attaches to.'),
    'position?': VectorSchema.describe('The position of the endpoint relative to the node.'),
  }),
)
  .or(
    type({
      'endpointNodeId?': type('string').describe('Node ID that this endpoint attaches to.'),
      'magnet?': type("'AUTO' | 'TOP' | 'BOTTOM' | 'LEFT' | 'RIGHT' | 'CENTER'").describe(
        'The magnet type is a string enum.',
      ),
    }),
  )
  .describe('Stores canvas location for a connector start/end point.')

export type ConnectorEndpointSchema = typeof ConnectorEndpointSchema.infer

export const ConnectorLineTypeSchema = type("'STRAIGHT' | 'ELBOWED' | 'CURVED'").describe(
  'Connector line type.',
)

export type ConnectorLineTypeSchema = typeof ConnectorLineTypeSchema.infer

export const ConnectorTextBackgroundSchema = type(CornerTraitSchema).and(MinimalFillsTraitSchema)

export type ConnectorTextBackgroundSchema = typeof ConnectorTextBackgroundSchema.infer

export const HasTextSublayerTraitSchema = type({
  characters: type('string').describe('Text contained within a text box.'),
})

export type HasTextSublayerTraitSchema = typeof HasTextSublayerTraitSchema.infer

export const ConnectorNodeSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type({
                type: type("'CONNECTOR'").describe(
                  'The type of this node, represented by the string literal "CONNECTOR"',
                ),
                connectorStart: ConnectorEndpointSchema.describe(
                  'The starting point of the connector.',
                ),
                connectorEnd: ConnectorEndpointSchema.describe(
                  'The ending point of the connector.',
                ),
                connectorStartStrokeCap: type(
                  "'NONE' | 'LINE_ARROW' | 'TRIANGLE_ARROW' | 'DIAMOND_FILLED' | 'CIRCLE_FILLED' | 'TRIANGLE_FILLED'",
                ).describe('A string enum describing the end cap of the start of the connector.'),
                connectorEndStrokeCap: type(
                  "'NONE' | 'LINE_ARROW' | 'TRIANGLE_ARROW' | 'DIAMOND_FILLED' | 'CIRCLE_FILLED' | 'TRIANGLE_FILLED'",
                ).describe('A string enum describing the end cap of the end of the connector.'),
                connectorLineType: ConnectorLineTypeSchema.describe('Connector line type.'),
                'textBackground?': ConnectorTextBackgroundSchema.describe(
                  'Connector text background.',
                ),
              }),
            ).and(IsLayerTraitSchema),
          ).and(HasLayoutTraitSchema),
        ).and(HasBlendModeAndOpacityTraitSchema),
      ).and(HasEffectsTraitSchema),
    ).and(HasExportSettingsTraitSchema),
  ).and(HasTextSublayerTraitSchema),
).and(MinimalStrokesTraitSchema)

export type ConnectorNodeSchema = typeof ConnectorNodeSchema.infer

export const ArcDataSchema = type({
  startingAngle: type('number').describe('Start of the sweep in radians.'),
  endingAngle: type('number').describe('End of the sweep in radians.'),
  innerRadius: type('number >= 0 & number <= 1').describe('Inner radius value between 0 and 1'),
}).describe(
  'Information about the arc properties of an ellipse. 0° is the x axis and increasing angles rotate clockwise.',
)

export type ArcDataSchema = typeof ArcDataSchema.infer

export const DefaultShapeTraitsSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(type(IsLayerTraitSchema).and(HasBlendModeAndOpacityTraitSchema)).and(
                HasLayoutTraitSchema,
              ),
            ).and(HasGeometryTraitSchema),
          ).and(HasExportSettingsTraitSchema),
        ).and(HasEffectsTraitSchema),
      ).and(HasMaskTraitSchema),
    ).and(TransitionSourceTraitSchema),
  ).and(VariableWidthStrokesTraitSchema),
).and(ComplexStrokesTraitSchema)

export type DefaultShapeTraitsSchema = typeof DefaultShapeTraitsSchema.infer

export const EllipseNodeSchema = type(
  type(
    type({
      type: type("'ELLIPSE'").describe(
        'The type of this node, represented by the string literal "ELLIPSE"',
      ),
      arcData: ArcDataSchema,
    }),
  ).and(DefaultShapeTraitsSchema),
).and(AnnotationsTraitSchema)

export type EllipseNodeSchema = typeof EllipseNodeSchema.infer

export const EmbedNodeSchema = type(
  type(
    type({
      type: type("'EMBED'").describe(
        'The type of this node, represented by the string literal "EMBED"',
      ),
    }),
  ).and(IsLayerTraitSchema),
).and(HasExportSettingsTraitSchema)

export type EmbedNodeSchema = typeof EmbedNodeSchema.infer

export const ComponentPropertySchema = type({
  type: ComponentPropertyTypeSchema.describe('Type of this component property.'),
  value: type(type('boolean').or('string'))
    .or(SlotContentIdSchema)
    .describe('Value of the property for this component instance.'),
  'preferredValues?': type(InstanceSwapPreferredValueSchema)
    .array()
    .describe(
      'Preferred values for this property. Only applicable if type is `INSTANCE_SWAP` or `SLOT`.',
    ),
  'boundVariables?': type({ 'value?': VariableAliasSchema }).describe(
    'The variables bound to a particular field on this component property',
  ),
}).describe('A property of a component.')

export type ComponentPropertySchema = typeof ComponentPropertySchema.infer

export const OverridesSchema = type({
  id: type('string').describe('A unique ID for a node.'),
  overriddenFields: type('string[]').describe('An array of properties.'),
}).describe('Fields directly overridden on an instance. Inherited overrides are not included.')

export type OverridesSchema = typeof OverridesSchema.infer

export const LineNodeSchema = type(
  type(
    type({
      type: type("'LINE'").describe(
        'The type of this node, represented by the string literal "LINE"',
      ),
    }),
  ).and(DefaultShapeTraitsSchema),
).and(AnnotationsTraitSchema)

export type LineNodeSchema = typeof LineNodeSchema.infer

export const LinkUnfurlNodeSchema = type(
  type(
    type({
      type: type("'LINK_UNFURL'").describe(
        'The type of this node, represented by the string literal "LINK_UNFURL"',
      ),
    }),
  ).and(IsLayerTraitSchema),
).and(HasExportSettingsTraitSchema)

export type LinkUnfurlNodeSchema = typeof LinkUnfurlNodeSchema.infer

export const RectangularShapeTraitsSchema = type(
  type(type(DefaultShapeTraitsSchema).and(CornerTraitSchema)).and(IndividualStrokesTraitSchema),
).and(AnnotationsTraitSchema)

export type RectangularShapeTraitsSchema = typeof RectangularShapeTraitsSchema.infer

export const RectangleNodeSchema = type(
  type({
    type: type("'RECTANGLE'").describe(
      'The type of this node, represented by the string literal "RECTANGLE"',
    ),
  }),
).and(RectangularShapeTraitsSchema)

export type RectangleNodeSchema = typeof RectangleNodeSchema.infer

export const CornerRadiusShapeTraitsSchema = type(DefaultShapeTraitsSchema).and(CornerTraitSchema)

export type CornerRadiusShapeTraitsSchema = typeof CornerRadiusShapeTraitsSchema.infer

export const RegularPolygonNodeSchema = type(
  type(
    type({
      type: type("'REGULAR_POLYGON'").describe(
        'The type of this node, represented by the string literal "REGULAR_POLYGON"',
      ),
    }),
  ).and(CornerRadiusShapeTraitsSchema),
).and(AnnotationsTraitSchema)

export type RegularPolygonNodeSchema = typeof RegularPolygonNodeSchema.infer

export const ShapeTypeSchema = type
  .enumerated(
    'SQUARE',
    'ELLIPSE',
    'ROUNDED_RECTANGLE',
    'DIAMOND',
    'TRIANGLE_UP',
    'TRIANGLE_DOWN',
    'PARALLELOGRAM_RIGHT',
    'PARALLELOGRAM_LEFT',
    'ENG_DATABASE',
    'ENG_QUEUE',
    'ENG_FILE',
    'ENG_FOLDER',
    'TRAPEZOID',
    'PREDEFINED_PROCESS',
    'SHIELD',
    'DOCUMENT_SINGLE',
    'DOCUMENT_MULTIPLE',
    'MANUAL_INPUT',
    'HEXAGON',
    'CHEVRON',
    'PENTAGON',
    'OCTAGON',
    'STAR',
    'PLUS',
    'ARROW_LEFT',
    'ARROW_RIGHT',
    'SUMMING_JUNCTION',
    'OR',
    'SPEECH_BUBBLE',
    'INTERNAL_STORAGE',
  )
  .describe('Geometric shape type.')

export type ShapeTypeSchema = typeof ShapeTypeSchema.infer

export const ShapeWithTextNodeSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type({
                      type: type("'SHAPE_WITH_TEXT'").describe(
                        'The type of this node, represented by the string literal "SHAPE_WITH_TEXT"',
                      ),
                      shapeType: ShapeTypeSchema.describe(
                        'Geometric shape type. Most shape types have the same name as their tooltip but there are a few exceptions. ENG_DATABASE: Cylinder, ENG_QUEUE: Horizontal cylinder, ENG_FILE: File, ENG_FOLDER: Folder.',
                      ),
                    }),
                  ).and(IsLayerTraitSchema),
                ).and(HasLayoutTraitSchema),
              ).and(HasBlendModeAndOpacityTraitSchema),
            ).and(MinimalFillsTraitSchema),
          ).and(HasMaskTraitSchema),
        ).and(HasEffectsTraitSchema),
      ).and(HasExportSettingsTraitSchema),
    ).and(HasTextSublayerTraitSchema),
  ).and(CornerTraitSchema),
).and(MinimalStrokesTraitSchema)

export type ShapeWithTextNodeSchema = typeof ShapeWithTextNodeSchema.infer

export const SliceNodeSchema = type(
  type({
    type: type("'SLICE'").describe(
      'The type of this node, represented by the string literal "SLICE"',
    ),
  }),
).and(IsLayerTraitSchema)

export type SliceNodeSchema = typeof SliceNodeSchema.infer

export const StarNodeSchema = type(
  type(
    type({
      type: type("'STAR'").describe(
        'The type of this node, represented by the string literal "STAR"',
      ),
    }),
  ).and(CornerRadiusShapeTraitsSchema),
).and(AnnotationsTraitSchema)

export type StarNodeSchema = typeof StarNodeSchema.infer

export const StickyNodeSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type({
                  type: type("'STICKY'").describe(
                    'The type of this node, represented by the string literal "STICKY"',
                  ),
                  'authorVisible?': type('boolean').describe('If true, author name is visible.'),
                }),
              ).and(IsLayerTraitSchema),
            ).and(HasLayoutTraitSchema),
          ).and(HasBlendModeAndOpacityTraitSchema),
        ).and(MinimalFillsTraitSchema),
      ).and(HasMaskTraitSchema),
    ).and(HasEffectsTraitSchema),
  ).and(HasExportSettingsTraitSchema),
).and(HasTextSublayerTraitSchema)

export type StickyNodeSchema = typeof StickyNodeSchema.infer

export const TableCellNodeSchema = type(
  type(
    type(
      type(
        type({
          type: type("'TABLE_CELL'").describe(
            'The type of this node, represented by the string literal "TABLE_CELL"',
          ),
        }),
      ).and(IsLayerTraitSchema),
    ).and(MinimalFillsTraitSchema),
  ).and(HasLayoutTraitSchema),
).and(HasTextSublayerTraitSchema)

export type TableCellNodeSchema = typeof TableCellNodeSchema.infer

export const HyperlinkSchema = type({
  type: type("'URL' | 'NODE'").describe('The type of hyperlink. Can be either `URL` or `NODE`.'),
  'url?': type('string').describe('The URL that the hyperlink points to, if `type` is `URL`.'),
  'nodeID?': type('string').describe(
    'The ID of the node that the hyperlink points to, if `type` is `NODE`.',
  ),
}).describe('A link to either a URL or another frame (node) in the document.')

export type HyperlinkSchema = typeof HyperlinkSchema.infer

export const BaseTypeStyleSchema = type({
  'fontFamily?': type('string').describe('Font family of text (standard name).'),
  'fontPostScriptName?': type('string | null').describe('PostScript font name.'),
  'fontStyle?': type('string').describe(
    'Describes visual weight or emphasis, such as Bold or Italic.',
  ),
  'italic?': type('boolean').describe('Whether or not text is italicized.'),
  'fontWeight?': type('number').describe('Numeric font weight.'),
  'fontSize?': type('number').describe('Font size in px.'),
  'textCase?': type(
    "'ORIGINAL' | 'UPPER' | 'LOWER' | 'TITLE' | 'SMALL_CAPS' | 'SMALL_CAPS_FORCED'",
  ).describe('Text casing applied to the node, default is the original casing.'),
  'textAlignHorizontal?': type("'LEFT' | 'RIGHT' | 'CENTER' | 'JUSTIFIED'").describe(
    'Horizontal text alignment as string enum.',
  ),
  'textAlignVertical?': type("'TOP' | 'CENTER' | 'BOTTOM'").describe(
    'Vertical text alignment as string enum.',
  ),
  'letterSpacing?': type('number').describe('Space between characters in px.'),
  'fills?': type(PaintSchema)
    .array()
    .describe('An array of fill paints applied to the characters.'),
  'hyperlink?': HyperlinkSchema.describe('Link to a URL or frame.'),
  'opentypeFlags?': type({ '[string]': 'number' }).describe(
    "A map of OpenType feature flags to 1 or 0, 1 if it is enabled and 0 if it is disabled. Note that some flags aren't reflected here. For example, SMCP (small caps) is still represented by the `textCase` field.",
  ),
  'semanticWeight?': type("'BOLD' | 'NORMAL'").describe(
    'Indicates how the font weight was overridden when there is a text style override.',
  ),
  'semanticItalic?': type("'ITALIC' | 'NORMAL'").describe(
    'Indicates how the font style was overridden when there is a text style override.',
  ),
})

export type BaseTypeStyleSchema = typeof BaseTypeStyleSchema.infer

export const TypeStyleSchema = type(
  type({
    'paragraphSpacing?': type('number').describe(
      'Space between paragraphs in px, 0 if not present.',
    ),
    'paragraphIndent?': type('number').describe('Paragraph indentation in px, 0 if not present.'),
    'listSpacing?': type('number').describe('Space between list items in px, 0 if not present.'),
    'textDecoration?': type("'NONE' | 'STRIKETHROUGH' | 'UNDERLINE'").describe(
      'Text decoration applied to the node, default is none.',
    ),
    'fontVariantPosition?': type("'NORMAL' | 'SUPER' | 'SUB'").describe(
      'Whether the text is formatted as superscript or subscript.',
    ),
    'textAutoResize?': type("'NONE' | 'WIDTH_AND_HEIGHT' | 'HEIGHT' | 'TRUNCATE'").describe(
      'Dimensions along which text will auto resize, default is that the text does not auto-resize. TRUNCATE means that the text will be shortened and trailing text will be replaced with "…" if the text contents is larger than the bounds. `TRUNCATE` as a return value is deprecated and will be removed in a future version. Read from `textTruncation` instead.',
    ),
    'textTruncation?': type("'DISABLED' | 'ENDING'").describe(
      'Whether this text node will truncate with an ellipsis when the text contents is larger than the text node.',
    ),
    'maxLines?': type('number').describe(
      'When `textTruncation: "ENDING"` is set, `maxLines` determines how many lines a text node can grow to before it truncates.',
    ),
    'lineHeightPx?': type('number').describe('Line height in px.'),
    'lineHeightPercent?': type('number').describe(
      'Line height as a percentage of normal line height. This is deprecated; in a future version of the API only lineHeightPx and lineHeightPercentFontSize will be returned.',
    ),
    'lineHeightPercentFontSize?': type('number').describe(
      'Line height as a percentage of the font size. Only returned when `lineHeightPercent` (deprecated) is not 100.',
    ),
    'lineHeightUnit?': type("'PIXELS' | 'FONT_SIZE_%' | 'INTRINSIC_%'").describe(
      'The unit of the line height value specified by the user.',
    ),
    'isOverrideOverTextStyle?': type('boolean').describe(
      'Whether or not this style has overrides over a text style. The possible fields to override are semanticWeight, semanticItalic, hyperlink, and textDecoration. If this is true, then those fields are overrides if present.',
    ),
    'boundVariables?': type({
      'fontFamily?': VariableAliasSchema,
      'fontSize?': VariableAliasSchema,
      'fontStyle?': VariableAliasSchema,
      'fontWeight?': VariableAliasSchema,
      'letterSpacing?': VariableAliasSchema,
      'lineHeight?': VariableAliasSchema,
      'paragraphSpacing?': VariableAliasSchema,
      'paragraphIndent?': VariableAliasSchema,
    }).describe('The variables bound to a particular field on this style'),
  }).describe('Metadata for character formatting.'),
).and(BaseTypeStyleSchema)

export type TypeStyleSchema = typeof TypeStyleSchema.infer

export const TypePropertiesTraitSchema = type({
  characters: type('string').describe('The raw characters in the text node.'),
  style: TypeStyleSchema.describe('Style of text including font family and weight.'),
  characterStyleOverrides: type('number[]').describe(
    "The array corresponds to characters in the text box, where each element references the 'styleOverrideTable' to apply specific styles to each character. The array's length can be less than or equal to the number of characters due to the removal of trailing zeros. Elements with a value of 0 indicate characters that use the default type style. If the array is shorter than the total number of characters, the characters beyond the array's length also use the default style.",
  ),
  'layoutVersion?': type('number').describe(
    'Internal property, preserved for backward compatibility. Avoid using this value.',
  ),
  styleOverrideTable: type({ '[string]': TypeStyleSchema }).describe(
    'Map from ID to TypeStyle for looking up style overrides.',
  ),
  lineTypes: type("'NONE' | 'ORDERED' | 'UNORDERED'")
    .array()
    .describe(
      'An array with the same number of elements as lines in the text node, where lines are delimited by newline or paragraph separator characters. Each element in the array corresponds to the list type of a specific line. List types are represented as string enums with one of these possible values:\n\n- `NONE`: Not a list item.\n- `ORDERED`: Text is an ordered list (numbered).\n- `UNORDERED`: Text is an unordered list (bulleted).',
    ),
  lineIndentations: type('number[]').describe(
    'An array with the same number of elements as lines in the text node, where lines are delimited by newline or paragraph separator characters. Each element in the array corresponds to the indentation level of a specific line.',
  ),
})

export type TypePropertiesTraitSchema = typeof TypePropertiesTraitSchema.infer

export const TextNodeSchema = type(
  type(
    type(
      type({
        type: type("'TEXT'").describe(
          'The type of this node, represented by the string literal "TEXT"',
        ),
      }),
    ).and(DefaultShapeTraitsSchema),
  ).and(TypePropertiesTraitSchema),
).and(AnnotationsTraitSchema)

export type TextNodeSchema = typeof TextNodeSchema.infer

export const TextPathTypeStyleSchema = type(
  type({
    'isOverrideOverTextStyle?': type('boolean').describe(
      'Whether or not this style has overrides over a text style. The possible fields to override are semanticWeight, semanticItalic, and hyperlink. If this is true, then those fields are overrides if present.',
    ),
    'boundVariables?': type({
      'fontFamily?': VariableAliasSchema,
      'fontSize?': VariableAliasSchema,
      'fontStyle?': VariableAliasSchema,
      'fontWeight?': VariableAliasSchema,
      'letterSpacing?': VariableAliasSchema,
    }).describe('The variables bound to a particular field on this style'),
  }).describe('Metadata for character formatting for styles used in text paths.'),
).and(BaseTypeStyleSchema)

export type TextPathTypeStyleSchema = typeof TextPathTypeStyleSchema.infer

export const TextPathPropertiesTraitSchema = type({
  characters: type('string').describe('The raw characters in the text path node.'),
  style: TextPathTypeStyleSchema.describe('Style of text including font family and weight.'),
  characterStyleOverrides: type('number[]').describe(
    "The array corresponds to characters in the text box, where each element references the 'styleOverrideTable' to apply specific styles to each character. The array's length can be less than or equal to the number of characters due to the removal of trailing zeros. Elements with a value of 0 indicate characters that use the default type style. If the array is shorter than the total number of characters, the characters beyond the array's length also use the default style.",
  ),
  'layoutVersion?': type('number').describe(
    'Internal property, preserved for backward compatibility. Avoid using this value.',
  ),
  styleOverrideTable: type({ '[string]': TextPathTypeStyleSchema }).describe(
    'Map from ID to TextPathTypeStyle for looking up style overrides.',
  ),
  textPathStartData: 'unknown',
})

export type TextPathPropertiesTraitSchema = typeof TextPathPropertiesTraitSchema.infer

export const TextPathNodeSchema = type(
  type(
    type({
      type: type("'TEXT_PATH'").describe(
        'The type of this node, represented by the string literal "TEXT_PATH"',
      ),
    }),
  ).and(DefaultShapeTraitsSchema),
).and(TextPathPropertiesTraitSchema)

export type TextPathNodeSchema = typeof TextPathNodeSchema.infer

export const TransformModifiersTraitSchema = type({})

export type TransformModifiersTraitSchema = typeof TransformModifiersTraitSchema.infer

export const VectorNodeSchema = type(
  type(
    type({
      type: type("'VECTOR'").describe(
        'The type of this node, represented by the string literal "VECTOR"',
      ),
    }),
  ).and(CornerRadiusShapeTraitsSchema),
).and(AnnotationsTraitSchema)

export type VectorNodeSchema = typeof VectorNodeSchema.infer

export const WashiTapeNodeSchema = type(
  type({
    type: type("'WASHI_TAPE'").describe(
      'The type of this node, represented by the string literal "WASHI_TAPE"',
    ),
  }),
).and(DefaultShapeTraitsSchema)

export type WashiTapeNodeSchema = typeof WashiTapeNodeSchema.infer

export const HasChildrenTraitSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().HasChildrenTraitSchema

export type HasChildrenTraitSchema = typeof HasChildrenTraitSchema.infer

export const SubcanvasNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().SubcanvasNodeSchema

export type SubcanvasNodeSchema = typeof SubcanvasNodeSchema.infer

export const BooleanOperationNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().BooleanOperationNodeSchema

export type BooleanOperationNodeSchema = typeof BooleanOperationNodeSchema.infer

export const ComponentNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().ComponentNodeSchema

export type ComponentNodeSchema = typeof ComponentNodeSchema.infer

export const FrameTraitsSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().FrameTraitsSchema

export type FrameTraitsSchema = typeof FrameTraitsSchema.infer

export const ComponentSetNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().ComponentSetNodeSchema

export type ComponentSetNodeSchema = typeof ComponentSetNodeSchema.infer

export const FrameNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().FrameNodeSchema

export type FrameNodeSchema = typeof FrameNodeSchema.infer

export const GroupNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().GroupNodeSchema

export type GroupNodeSchema = typeof GroupNodeSchema.infer

export const InstanceNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().InstanceNodeSchema

export type InstanceNodeSchema = typeof InstanceNodeSchema.infer

export const SectionNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().SectionNodeSchema

export type SectionNodeSchema = typeof SectionNodeSchema.infer

export const TableNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().TableNodeSchema

export type TableNodeSchema = typeof TableNodeSchema.infer

export const TransformGroupNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().TransformGroupNodeSchema

export type TransformGroupNodeSchema = typeof TransformGroupNodeSchema.infer

export const WidgetNodeSchema = scope({
  ConnectorNodeSchema: ConnectorNodeSchema,
  EllipseNodeSchema: EllipseNodeSchema,
  EmbedNodeSchema: EmbedNodeSchema,
  LineNodeSchema: LineNodeSchema,
  LinkUnfurlNodeSchema: LinkUnfurlNodeSchema,
  RectangleNodeSchema: RectangleNodeSchema,
  RegularPolygonNodeSchema: RegularPolygonNodeSchema,
  ShapeWithTextNodeSchema: ShapeWithTextNodeSchema,
  SliceNodeSchema: SliceNodeSchema,
  StarNodeSchema: StarNodeSchema,
  StickyNodeSchema: StickyNodeSchema,
  TableCellNodeSchema: TableCellNodeSchema,
  TextNodeSchema: TextNodeSchema,
  TextPathNodeSchema: TextPathNodeSchema,
  VectorNodeSchema: VectorNodeSchema,
  WashiTapeNodeSchema: WashiTapeNodeSchema,
  IsLayerTraitSchema: IsLayerTraitSchema,
  HasBlendModeAndOpacityTraitSchema: HasBlendModeAndOpacityTraitSchema,
  HasLayoutTraitSchema: HasLayoutTraitSchema,
  HasGeometryTraitSchema: HasGeometryTraitSchema,
  HasExportSettingsTraitSchema: HasExportSettingsTraitSchema,
  HasEffectsTraitSchema: HasEffectsTraitSchema,
  HasMaskTraitSchema: HasMaskTraitSchema,
  TransitionSourceTraitSchema: TransitionSourceTraitSchema,
  ComponentPropertiesTraitSchema: ComponentPropertiesTraitSchema,
  HasFramePropertiesTraitSchema: HasFramePropertiesTraitSchema,
  CornerTraitSchema: CornerTraitSchema,
  IndividualStrokesTraitSchema: IndividualStrokesTraitSchema,
  VariableWidthStrokesTraitSchema: VariableWidthStrokesTraitSchema,
  ComplexStrokesTraitSchema: ComplexStrokesTraitSchema,
  DevStatusTraitSchema: DevStatusTraitSchema,
  AnnotationsTraitSchema: AnnotationsTraitSchema,
  ComponentPropertySchema: ComponentPropertySchema,
  OverridesSchema: OverridesSchema,
  MinimalStrokesTraitSchema: MinimalStrokesTraitSchema,
  TransformModifiersTraitSchema: TransformModifiersTraitSchema,
  FrameTraitsSchema:
    'IsLayerTraitSchema & HasBlendModeAndOpacityTraitSchema & HasChildrenTraitSchema & HasLayoutTraitSchema & HasFramePropertiesTraitSchema & CornerTraitSchema & HasGeometryTraitSchema & HasExportSettingsTraitSchema & HasEffectsTraitSchema & HasMaskTraitSchema & TransitionSourceTraitSchema & IndividualStrokesTraitSchema & VariableWidthStrokesTraitSchema & ComplexStrokesTraitSchema & DevStatusTraitSchema & AnnotationsTraitSchema',
  ComponentNodeSchema: [
    [
      {
        type: [
          "'COMPONENT'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  ComponentSetNodeSchema: [
    [
      {
        type: [
          "'COMPONENT_SET'",
          '@',
          'The type of this node, represented by the string literal "COMPONENT_SET"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'ComponentPropertiesTraitSchema',
  ],
  FrameNodeSchema: [
    { type: ["'FRAME'", '@', 'The type of this node, represented by the string literal "FRAME"'] },
    '&',
    'FrameTraitsSchema',
  ],
  GroupNodeSchema: [
    { type: ["'GROUP'", '@', 'The type of this node, represented by the string literal "GROUP"'] },
    '&',
    'FrameTraitsSchema',
  ],
  InstanceNodeSchema: [
    {
      type: [
        "'INSTANCE'",
        '@',
        'The type of this node, represented by the string literal "INSTANCE"',
      ],
      componentId: ['string', '@', 'ID of component that this instance came from.'],
      'isExposedInstance?': [
        'boolean',
        '@',
        'If true, this node has been marked as exposed to its containing component or component set.',
      ],
      'exposedInstances?': [
        'string[]',
        '@',
        "IDs of instances that have been exposed to this node's level.",
      ],
      'componentProperties?': [
        { '[string]': 'ComponentPropertySchema' },
        '@',
        'A mapping of name to `ComponentProperty` for all component properties on this instance. Each property has a type, value, and other optional values.',
      ],
      overrides: [
        'OverridesSchema[]',
        '@',
        'An array of all of the fields directly overridden on this instance. Inherited overrides are not included.',
      ],
    },
    '&',
    'FrameTraitsSchema',
  ],
  SectionNodeSchema: [
    [
      [
        [
          [
            {
              type: [
                "'SECTION'",
                '@',
                'The type of this node, represented by the string literal "SECTION"',
              ],
              sectionContentsHidden: [
                'boolean',
                '@',
                'Whether the contents of the section are visible',
              ],
            },
            '&',
            'IsLayerTraitSchema',
          ],
          '&',
          'HasGeometryTraitSchema',
        ],
        '&',
        'HasChildrenTraitSchema',
      ],
      '&',
      'HasLayoutTraitSchema',
    ],
    '&',
    'DevStatusTraitSchema',
  ],
  TableNodeSchema: [
    [
      [
        [
          [
            [
              [
                {
                  type: [
                    "'TABLE'",
                    '@',
                    'The type of this node, represented by the string literal "TABLE"',
                  ],
                },
                '&',
                'IsLayerTraitSchema',
              ],
              '&',
              'HasChildrenTraitSchema',
            ],
            '&',
            'HasLayoutTraitSchema',
          ],
          '&',
          'MinimalStrokesTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasBlendModeAndOpacityTraitSchema',
    ],
    '&',
    'HasExportSettingsTraitSchema',
  ],
  TransformGroupNodeSchema: [
    [
      {
        type: [
          "'TRANSFORM_GROUP'",
          '@',
          'The type of this node, represented by the string literal "TRANSFORM_GROUP"',
        ],
      },
      '&',
      'FrameTraitsSchema',
    ],
    '&',
    'TransformModifiersTraitSchema',
  ],
  WidgetNodeSchema: [
    [
      [
        {
          type: [
            "'WIDGET'",
            '@',
            'The type of this node, represented by the string literal "WIDGET"',
          ],
        },
        '&',
        'IsLayerTraitSchema',
      ],
      '&',
      'HasExportSettingsTraitSchema',
    ],
    '&',
    'HasChildrenTraitSchema',
  ],
  SubcanvasNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      'BooleanOperationNodeSchema',
                                                      '&',
                                                      { type: "'BOOLEAN_OPERATION'" },
                                                    ],
                                                    '|',
                                                    [
                                                      'ComponentNodeSchema',
                                                      '&',
                                                      { type: "'COMPONENT'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'ComponentSetNodeSchema',
                                                    '&',
                                                    { type: "'COMPONENT_SET'" },
                                                  ],
                                                ],
                                                '|',
                                                [
                                                  'ConnectorNodeSchema',
                                                  '&',
                                                  { type: "'CONNECTOR'" },
                                                ],
                                              ],
                                              '|',
                                              ['EllipseNodeSchema', '&', { type: "'ELLIPSE'" }],
                                            ],
                                            '|',
                                            ['EmbedNodeSchema', '&', { type: "'EMBED'" }],
                                          ],
                                          '|',
                                          ['FrameNodeSchema', '&', { type: "'FRAME'" }],
                                        ],
                                        '|',
                                        ['GroupNodeSchema', '&', { type: "'GROUP'" }],
                                      ],
                                      '|',
                                      ['InstanceNodeSchema', '&', { type: "'INSTANCE'" }],
                                    ],
                                    '|',
                                    ['LineNodeSchema', '&', { type: "'LINE'" }],
                                  ],
                                  '|',
                                  ['LinkUnfurlNodeSchema', '&', { type: "'LINK_UNFURL'" }],
                                ],
                                '|',
                                ['RectangleNodeSchema', '&', { type: "'RECTANGLE'" }],
                              ],
                              '|',
                              ['RegularPolygonNodeSchema', '&', { type: "'REGULAR_POLYGON'" }],
                            ],
                            '|',
                            ['SectionNodeSchema', '&', { type: "'SECTION'" }],
                          ],
                          '|',
                          ['ShapeWithTextNodeSchema', '&', { type: "'SHAPE_WITH_TEXT'" }],
                        ],
                        '|',
                        ['SliceNodeSchema', '&', { type: "'SLICE'" }],
                      ],
                      '|',
                      ['StarNodeSchema', '&', { type: "'STAR'" }],
                    ],
                    '|',
                    ['StickyNodeSchema', '&', { type: "'STICKY'" }],
                  ],
                  '|',
                  ['TableNodeSchema', '&', { type: "'TABLE'" }],
                ],
                '|',
                ['TableCellNodeSchema', '&', { type: "'TABLE_CELL'" }],
              ],
              '|',
              ['TextNodeSchema', '&', { type: "'TEXT'" }],
            ],
            '|',
            ['TextPathNodeSchema', '&', { type: "'TEXT_PATH'" }],
          ],
          '|',
          ['TransformGroupNodeSchema', '&', { type: "'TRANSFORM_GROUP'" }],
        ],
        '|',
        ['VectorNodeSchema', '&', { type: "'VECTOR'" }],
      ],
      '|',
      ['WashiTapeNodeSchema', '&', { type: "'WASHI_TAPE'" }],
    ],
    '|',
    ['WidgetNodeSchema', '&', { type: "'WIDGET'" }],
  ],
  HasChildrenTraitSchema: {
    children: [
      'SubcanvasNodeSchema[]',
      '@',
      'An array of nodes that are direct children of this node',
    ],
  },
  BooleanOperationNodeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    {
                      type: [
                        "'BOOLEAN_OPERATION'",
                        '@',
                        'The type of this node, represented by the string literal "BOOLEAN_OPERATION"',
                      ],
                      booleanOperation: [
                        "'UNION' | 'INTERSECT' | 'SUBTRACT' | 'EXCLUDE'",
                        '@',
                        'A string enum indicating the type of boolean operation applied.',
                      ],
                    },
                    '&',
                    'IsLayerTraitSchema',
                  ],
                  '&',
                  'HasBlendModeAndOpacityTraitSchema',
                ],
                '&',
                'HasChildrenTraitSchema',
              ],
              '&',
              'HasLayoutTraitSchema',
            ],
            '&',
            'HasGeometryTraitSchema',
          ],
          '&',
          'HasExportSettingsTraitSchema',
        ],
        '&',
        'HasEffectsTraitSchema',
      ],
      '&',
      'HasMaskTraitSchema',
    ],
    '&',
    'TransitionSourceTraitSchema',
  ],
}).export().WidgetNodeSchema

export type WidgetNodeSchema = typeof WidgetNodeSchema.infer

export const FlowStartingPointSchema = type({
  nodeId: type('string').describe('Unique identifier specifying the frame.'),
  name: type('string').describe('Name of flow.'),
}).describe('A flow starting point used when launching a prototype to enter Presentation view.')

export type FlowStartingPointSchema = typeof FlowStartingPointSchema.infer

export const SizeSchema = type({
  width: type('number').describe('The width of a size.'),
  height: type('number').describe('the height of a size.'),
}).describe('A width and a height.')

export type SizeSchema = typeof SizeSchema.infer

export const PrototypeDeviceSchema = type({
  type: "'NONE' | 'PRESET' | 'CUSTOM' | 'PRESENTATION'",
  'size?': SizeSchema,
  'presetIdentifier?': 'string',
  rotation: "'NONE' | 'CCW_90'",
}).describe('The device used to view a prototype.')

export type PrototypeDeviceSchema = typeof PrototypeDeviceSchema.infer

export const MeasurementStartEndSchema = type({
  nodeId: 'string',
  side: "'TOP' | 'RIGHT' | 'BOTTOM' | 'LEFT'",
}).describe('The node and side a measurement is pinned to')

export type MeasurementStartEndSchema = typeof MeasurementStartEndSchema.infer

export const MeasurementOffsetInnerSchema = type({ type: "'INNER'", relative: 'number' }).describe(
  'Measurement offset relative to the inside of the start node',
)

export type MeasurementOffsetInnerSchema = typeof MeasurementOffsetInnerSchema.infer

export const MeasurementOffsetOuterSchema = type({ type: "'OUTER'", fixed: 'number' }).describe(
  'Measurement offset relative to the outside of the start node',
)

export type MeasurementOffsetOuterSchema = typeof MeasurementOffsetOuterSchema.infer

export const MeasurementSchema = type({
  id: 'string',
  start: MeasurementStartEndSchema,
  end: MeasurementStartEndSchema,
  offset: type(MeasurementOffsetInnerSchema).or(MeasurementOffsetOuterSchema),
  'freeText?': type('string').describe(
    'When manually overridden, the displayed value of the measurement',
  ),
}).describe('A pinned distance between two nodes in Dev Mode')

export type MeasurementSchema = typeof MeasurementSchema.infer

export const CanvasNodeSchema = type(
  type(
    type({
      type: "'CANVAS'",
      children: type(SubcanvasNodeSchema).array(),
      backgroundColor: RGBASchema.describe('Background color of the canvas.'),
      prototypeStartNodeID: type('string | null').describe(
        'Node ID that corresponds to the start frame for prototypes. This is deprecated with the introduction of multiple flows. Please use the `flowStartingPoints` field.',
      ),
      flowStartingPoints: type(FlowStartingPointSchema)
        .array()
        .describe(
          'An array of flow starting points sorted by its position in the prototype settings panel.',
        ),
      prototypeDevice: PrototypeDeviceSchema.describe('The device used to view a prototype.'),
      'prototypeBackgrounds?': type(RGBASchema)
        .array()
        .describe(
          'The background color of the prototype (currently only supports a single solid color paint).',
        ),
      'measurements?': type(MeasurementSchema).array(),
    }),
  ).and(IsLayerTraitSchema),
).and(HasExportSettingsTraitSchema)

export type CanvasNodeSchema = typeof CanvasNodeSchema.infer

export const DocumentNodeSchema = type(
  type({ type: "'DOCUMENT'", children: type(CanvasNodeSchema).array() }),
).and(IsLayerTraitSchema)

export type DocumentNodeSchema = typeof DocumentNodeSchema.infer

export const NodeSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(BooleanOperationNodeSchema).and({
                                                        type: "'BOOLEAN_OPERATION'",
                                                      }),
                                                    ).or(
                                                      type(ComponentNodeSchema).and({
                                                        type: "'COMPONENT'",
                                                      }),
                                                    ),
                                                  ).or(
                                                    type(ComponentSetNodeSchema).and({
                                                      type: "'COMPONENT_SET'",
                                                    }),
                                                  ),
                                                ).or(
                                                  type(ConnectorNodeSchema).and({
                                                    type: "'CONNECTOR'",
                                                  }),
                                                ),
                                              ).or(
                                                type(EllipseNodeSchema).and({ type: "'ELLIPSE'" }),
                                              ),
                                            ).or(type(EmbedNodeSchema).and({ type: "'EMBED'" })),
                                          ).or(type(FrameNodeSchema).and({ type: "'FRAME'" })),
                                        ).or(type(GroupNodeSchema).and({ type: "'GROUP'" })),
                                      ).or(type(InstanceNodeSchema).and({ type: "'INSTANCE'" })),
                                    ).or(type(LineNodeSchema).and({ type: "'LINE'" })),
                                  ).or(type(LinkUnfurlNodeSchema).and({ type: "'LINK_UNFURL'" })),
                                ).or(type(RectangleNodeSchema).and({ type: "'RECTANGLE'" })),
                              ).or(
                                type(RegularPolygonNodeSchema).and({ type: "'REGULAR_POLYGON'" }),
                              ),
                            ).or(type(SectionNodeSchema).and({ type: "'SECTION'" })),
                          ).or(type(ShapeWithTextNodeSchema).and({ type: "'SHAPE_WITH_TEXT'" })),
                        ).or(type(SliceNodeSchema).and({ type: "'SLICE'" })),
                      ).or(type(StarNodeSchema).and({ type: "'STAR'" })),
                    ).or(type(StickyNodeSchema).and({ type: "'STICKY'" })),
                  ).or(type(TableNodeSchema).and({ type: "'TABLE'" })),
                ).or(type(TableCellNodeSchema).and({ type: "'TABLE_CELL'" })),
              ).or(type(TextNodeSchema).and({ type: "'TEXT'" })),
            ).or(type(TextPathNodeSchema).and({ type: "'TEXT_PATH'" })),
          ).or(type(TransformGroupNodeSchema).and({ type: "'TRANSFORM_GROUP'" })),
        ).or(type(VectorNodeSchema).and({ type: "'VECTOR'" })),
      ).or(type(WashiTapeNodeSchema).and({ type: "'WASHI_TAPE'" })),
    ).or(type(WidgetNodeSchema).and({ type: "'WIDGET'" })),
  ).or(type(DocumentNodeSchema).and({ type: "'DOCUMENT'" })),
).or(type(CanvasNodeSchema).and({ type: "'CANVAS'" }))

export type NodeSchema = typeof NodeSchema.infer

export const StyleTypeSchema = type("'FILL' | 'TEXT' | 'EFFECT' | 'GRID'").describe(
  'The type of style',
)

export type StyleTypeSchema = typeof StyleTypeSchema.infer

export const StyleSchema = type({
  key: type('string').describe('The key of the style'),
  name: type('string').describe('Name of the style'),
  description: type('string').describe('Description of the style'),
  remote: type('boolean').describe(
    "Whether this style is a remote style that doesn't live in this file",
  ),
  styleType: StyleTypeSchema,
}).describe(
  "A set of properties that can be applied to nodes and published. Styles for a property can be created in the corresponding property's panel while editing a file.",
)

export type StyleSchema = typeof StyleSchema.infer

export const DocumentationLinkSchema = type({
  uri: type('string').describe('Should be a valid URI (e.g. https://www.figma.com).'),
}).describe('Represents a link to documentation for a component or component set.')

export type DocumentationLinkSchema = typeof DocumentationLinkSchema.infer

export const ComponentSchema = type({
  key: type('string').describe('The key of the component'),
  name: type('string').describe('Name of the component'),
  description: type('string').describe('The description of the component as entered in the editor'),
  'componentSetId?': type('string').describe(
    'The ID of the component set if the component belongs to one',
  ),
  documentationLinks: type(DocumentationLinkSchema)
    .array()
    .describe('An array of documentation links attached to this component'),
  remote: type('boolean').describe(
    "Whether this component is a remote component that doesn't live in this file",
  ),
}).describe(
  'A description of a main component. Helps you identify which component instances are attached to.',
)

export type ComponentSchema = typeof ComponentSchema.infer

export const ComponentSetSchema = type({
  key: type('string').describe('The key of the component set'),
  name: type('string').describe('Name of the component set'),
  description: type('string').describe(
    'The description of the component set as entered in the editor',
  ),
  'documentationLinks?': type(DocumentationLinkSchema)
    .array()
    .describe('An array of documentation links attached to this component set'),
  'remote?': type('boolean').describe(
    "Whether this component set is a remote component set that doesn't live in this file",
  ),
}).describe(
  'A description of a component set, which is a node containing a set of variants of a component.',
)

export type ComponentSetSchema = typeof ComponentSetSchema.infer

export const FrameOffsetSchema = type({
  node_id: type('string').describe('Unique id specifying the frame.'),
  node_offset: VectorSchema.describe('2D vector offset within the frame from the top-left corner.'),
}).describe('Position of a comment relative to the frame to which it is attached.')

export type FrameOffsetSchema = typeof FrameOffsetSchema.infer

export const RegionSchema = type({
  x: type('number').describe('X coordinate of the position.'),
  y: type('number').describe('Y coordinate of the position.'),
  region_height: type('number').describe(
    'The height of the comment region. Must be greater than 0.',
  ),
  region_width: type('number').describe('The width of the comment region. Must be greater than 0.'),
  'comment_pin_corner?': type("'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'").describe(
    "The corner of the comment region to pin to the node's corner as a string enum.",
  ),
}).describe('Position of a region comment on the canvas.')

export type RegionSchema = typeof RegionSchema.infer

export const FrameOffsetRegionSchema = type({
  node_id: type('string').describe('Unique id specifying the frame.'),
  node_offset: VectorSchema.describe('2D vector offset within the frame from the top-left corner.'),
  region_height: type('number').describe(
    'The height of the comment region. Must be greater than 0.',
  ),
  region_width: type('number').describe('The width of the comment region. Must be greater than 0.'),
  'comment_pin_corner?': type("'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'").describe(
    "The corner of the comment region to pin to the node's corner as a string enum.",
  ),
}).describe('Position of a region comment relative to the frame to which it is attached.')

export type FrameOffsetRegionSchema = typeof FrameOffsetRegionSchema.infer

export const UserSchema = type({
  id: type('string').describe('Unique stable id of the user.'),
  handle: type('string').describe('Name of the user.'),
  img_url: type('string').describe("URL link to the user's profile image."),
}).describe('A description of a user.')

export type UserSchema = typeof UserSchema.infer

export const EmojiSchema = type('string').describe(
  'The emoji type of reaction as shortcode (e.g. `:heart:`, `:+1::skin-tone-2:`). The list of accepted emoji shortcodes can be found in [this file](https://raw.githubusercontent.com/missive/emoji-mart/main/packages/emoji-mart-data/sets/14/native.json) under the top-level emojis and aliases fields, with optional skin tone modifiers when applicable.',
)

export type EmojiSchema = typeof EmojiSchema.infer

export const ReactionSchema = type({
  user: UserSchema.describe('The user who left the reaction.'),
  emoji: EmojiSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time at which the reaction was left.'),
}).describe('A reaction left by a user.')

export type ReactionSchema = typeof ReactionSchema.infer

export const CommentSchema = type({
  id: type('string').describe('Unique identifier for comment.'),
  client_meta: type(type(type(VectorSchema).or(FrameOffsetSchema)).or(RegionSchema))
    .or(FrameOffsetRegionSchema)
    .describe(
      'Positioning information of the comment. Includes information on the location of the comment pin, which is either the absolute coordinates on the canvas or a relative offset within a frame. If the comment is a region, it will also contain the region height, width, and position of the anchor in regards to the region.',
    ),
  file_key: type('string').describe('The file in which the comment lives'),
  'parent_id?': type('string').describe(
    'If present, the id of the comment to which this is the reply',
  ),
  user: UserSchema.describe('The user who left the comment'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time at which the comment was left'),
  'resolved_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('If set, the UTC ISO 8601 time the comment was resolved'),
  message: type('string').describe('The content of the comment'),
  order_id: type('string | null').describe(
    'Only set for top level comments. The number displayed with the comment in the UI',
  ),
  reactions: type(ReactionSchema).array().describe('An array of reactions to the comment'),
}).describe('A comment or reply left by a user.')

export type CommentSchema = typeof CommentSchema.infer

export const FrameInfoSchema = type({
  'nodeId?': type('string').describe('The ID of the frame node within the file.'),
  'name?': type('string').describe('The name of the frame node.'),
  'backgroundColor?': type('string').describe('The background color of the frame node.'),
  pageId: type('string').describe('The ID of the page containing the frame node.'),
  pageName: type('string').describe('The name of the page containing the frame node.'),
  'containingStateGroup?': type(
    type({
      'nodeId?': type('string').describe('The ID of the state group node.'),
      'name?': type('string').describe('The name of the state group node.'),
    }),
  )
    .or('null')
    .describe('Deprecated - Use containingComponentSet instead.'),
  'containingComponentSet?': type(
    type({
      'nodeId?': type('string').describe('The ID of the component set node.'),
      'name?': type('string').describe('The name of the component set node.'),
    }),
  )
    .or('null')
    .describe('The component set node that contains the frame node.'),
}).describe('Data on the frame a component resides in.')

export type FrameInfoSchema = typeof FrameInfoSchema.infer

export const PublishedComponentSchema = type({
  key: type('string').describe('The unique identifier for the component.'),
  file_key: type('string').describe(
    'The unique identifier of the Figma file that contains the component.',
  ),
  node_id: type('string').describe(
    'The unique identifier of the component node within the Figma file.',
  ),
  'thumbnail_url?': type('string').describe('A URL to a thumbnail image of the component.'),
  name: type('string').describe('The name of the component.'),
  description: type('string').describe(
    'The description of the component as entered by the publisher.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time when the component was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time when the component was last updated.'),
  user: UserSchema.describe('The user who last updated the component.'),
  'containing_frame?': FrameInfoSchema.describe('The containing frame of the component.'),
}).describe('An arrangement of published UI elements that can be instantiated across figma files.')

export type PublishedComponentSchema = typeof PublishedComponentSchema.infer

export const PublishedComponentSetSchema = type({
  key: type('string').describe('The unique identifier for the component set.'),
  file_key: type('string').describe(
    'The unique identifier of the Figma file that contains the component set.',
  ),
  node_id: type('string').describe(
    'The unique identifier of the component set node within the Figma file.',
  ),
  'thumbnail_url?': type('string').describe('A URL to a thumbnail image of the component set.'),
  name: type('string').describe('The name of the component set.'),
  description: type('string').describe(
    'The description of the component set as entered by the publisher.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time when the component set was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time when the component set was last updated.'),
  user: UserSchema.describe('The user who last updated the component set.'),
  'containing_frame?': FrameInfoSchema.describe('The containing frame of the component set.'),
}).describe('A node containing a set of variants of a component.')

export type PublishedComponentSetSchema = typeof PublishedComponentSetSchema.infer

export const PublishedStyleSchema = type({
  key: type('string').describe('The unique identifier for the style'),
  file_key: type('string').describe(
    'The unique identifier of the Figma file that contains the style.',
  ),
  node_id: type('string').describe('ID of the style node within the figma file'),
  style_type: StyleTypeSchema,
  'thumbnail_url?': type('string').describe('A URL to a thumbnail image of the style.'),
  name: type('string').describe('The name of the style.'),
  description: type('string').describe('The description of the style as entered by the publisher.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time when the style was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time when the style was last updated.'),
  user: UserSchema.describe('The user who last updated the style.'),
  sort_position: type('string').describe(
    'A user specified order number by which the style can be sorted.',
  ),
}).describe('A set of published properties that can be applied to nodes.')

export type PublishedStyleSchema = typeof PublishedStyleSchema.infer

export const ProjectSchema = type({
  id: type('string').describe('The ID of the project.'),
  name: type('string').describe('The name of the project.'),
}).describe('A Project can be identified by both the Project name, and the Project ID.')

export type ProjectSchema = typeof ProjectSchema.infer

export const VersionSchema = type({
  id: type('string').describe('Unique identifier for version'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time at which the version was created'),
  label: type('string | null').describe('The label given to the version in the editor'),
  description: type('string | null').describe(
    'The description of the version as entered in the editor',
  ),
  user: UserSchema.describe('The user that created the version'),
  'thumbnail_url?': type('string').describe('A URL to a thumbnail image of the file version.'),
}).describe('A version of a file')

export type VersionSchema = typeof VersionSchema.infer

export const CreateFolderRequestSchema = type({
  name: type('string').describe('The name of the folder.'),
  sharing_audience_control: type(
    "'plan_view' | 'plan_edit' | 'invite_only' | 'workspace_view' | 'workspace_edit'",
  ).describe(
    'The audience that can access the folder. Workspace audiences require the specified team to belong to a workspace.',
  ),
  '+': 'reject',
}).describe('Properties for the folder to create.')

export type CreateFolderRequestSchema = typeof CreateFolderRequestSchema.infer

export const FolderSchema = type({
  id: type('string').describe('The ID of the folder.'),
  name: type('string').describe('The name of the folder.'),
  parent_folder_id: type('string | null').describe(
    "The ID of the folder's parent folder, or null if the folder is a top-level folder in the team.",
  ),
  'sharing_audience_control?': type(
    "'plan_view' | 'plan_edit' | 'invite_only' | 'workspace_view' | 'workspace_edit'",
  ).describe('The audience that can access the folder.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the folder was created.'),
}).describe(
  'A Folder (previously called a "Project") is a collection of files and subfolders. Folders can be nested; a folder\'s parent is identified by `parent_folder_id`.',
)

export type FolderSchema = typeof FolderSchema.infer

export const WebhookV2EventSchema = type(
  "'PING' | 'FILE_UPDATE' | 'FILE_VERSION_UPDATE' | 'FILE_DELETE' | 'LIBRARY_PUBLISH' | 'FILE_COMMENT' | 'DEV_MODE_STATUS_UPDATE'",
).describe('An enum representing the possible events that a webhook can subscribe to')

export type WebhookV2EventSchema = typeof WebhookV2EventSchema.infer

export const WebhookV2StatusSchema = type("'ACTIVE' | 'PAUSED'").describe(
  'An enum representing the possible statuses you can set a webhook to:\n- `ACTIVE`: The webhook is healthy and receive all events\n- `PAUSED`: The webhook is paused and will not receive any events',
)

export type WebhookV2StatusSchema = typeof WebhookV2StatusSchema.infer

export const WebhookV2Schema = type({
  id: type('string').describe('The ID of the webhook'),
  event_type: WebhookV2EventSchema.describe('The event this webhook triggers on'),
  team_id: type('string').describe(
    'The team id you are subscribed to for updates. This is deprecated, use context and context_id instead',
  ),
  context: type('string').describe(
    'The type of context this webhook is attached to. The value will be "PROJECT", "TEAM", or "FILE"',
  ),
  context_id: type('string').describe('The ID of the context this webhook is attached to'),
  plan_api_id: type('string').describe(
    'The plan API ID of the team or organization where this webhook was created',
  ),
  status: WebhookV2StatusSchema.describe('The current status of the webhook'),
  client_id: type('string | null').describe(
    'The client ID of the OAuth application that registered this webhook, if any',
  ),
  passcode: type('string').describe(
    'The passcode that will be passed back to the webhook endpoint. For security, when using the GET endpoints, the value is an empty string',
  ),
  endpoint: type('string').describe('The endpoint that will be hit when the webhook is triggered'),
  description: type('string | null').describe(
    'Optional user-provided description or name for the webhook. This is provided to help make maintaining a number of webhooks more convenient. Max length 140 characters.',
  ),
}).describe('A description of an HTTP webhook (from Figma back to your application)')

export type WebhookV2Schema = typeof WebhookV2Schema.infer

export const WebhookV2RequestInfoSchema = type({
  id: type('string').describe('The ID of the webhook'),
  endpoint: type('string').describe('The actual endpoint the request was sent to'),
  payload: type({}).describe('The contents of the request that was sent to the endpoint'),
  sent_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC ISO 8601 timestamp of when the request was sent'),
}).describe('Information regarding the request sent to a webhook endpoint')

export type WebhookV2RequestInfoSchema = typeof WebhookV2RequestInfoSchema.infer

export const WebhookV2ResponseInfoSchema = type(
  type({
    status: type('string').describe('HTTP status code of the response'),
    received_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('UTC ISO 8601 timestamp of when the response was received'),
  }),
)
  .or('null')
  .describe('Information regarding the reply sent back from a webhook endpoint')

export type WebhookV2ResponseInfoSchema = typeof WebhookV2ResponseInfoSchema.infer

export const WebhookV2RequestSchema = type({
  webhook_id: type('string').describe('The ID of the webhook the requests were sent to'),
  request_info: WebhookV2RequestInfoSchema,
  response_info: WebhookV2ResponseInfoSchema,
  error_msg: type('string | null').describe(
    'Error message for this request. NULL if no error occurred',
  ),
}).describe('Information regarding the most recent interactions sent to a webhook endpoint')

export type WebhookV2RequestSchema = typeof WebhookV2RequestSchema.infer

export const LibraryItemDataSchema = type({
  key: type('string').describe('Unique identifier for the library item'),
  name: type('string').describe('Name of the library item'),
}).describe(
  'An object representing the library item information in the payload of the `LIBRARY_PUBLISH` event',
)

export type LibraryItemDataSchema = typeof LibraryItemDataSchema.infer

export const CommentFragmentSchema = type({
  'text?': type('string').describe('Comment text that is set if a fragment is text based'),
  'mention?': type('string').describe('User id that is set if a fragment refers to a user mention'),
}).describe(
  'An object representing a fragment of a comment left by a user, used in the payload of the `FILE_COMMENT` event. Note only ONE of the fields below will be set',
)

export type CommentFragmentSchema = typeof CommentFragmentSchema.infer

export const WebhookBasePayloadSchema = type({
  passcode: type('string').describe(
    'The passcode specified when the webhook was created, should match what was initially provided',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC ISO 8601 timestamp of when the event was triggered.'),
  webhook_id: type('string').describe('The id of the webhook that caused the callback'),
})

export type WebhookBasePayloadSchema = typeof WebhookBasePayloadSchema.infer

export const WebhookPingPayloadSchema = type(WebhookBasePayloadSchema).and(
  type({ event_type: "'PING'" }),
)

export type WebhookPingPayloadSchema = typeof WebhookPingPayloadSchema.infer

export const WebhookFileUpdatePayloadSchema = type(WebhookBasePayloadSchema).and(
  type({
    event_type: "'FILE_UPDATE'",
    file_key: type('string').describe('The key of the file that was updated'),
    file_name: type('string').describe('The name of the file that was updated'),
  }),
)

export type WebhookFileUpdatePayloadSchema = typeof WebhookFileUpdatePayloadSchema.infer

export const WebhookFileDeletePayloadSchema = type(WebhookBasePayloadSchema).and(
  type({
    event_type: "'FILE_DELETE'",
    file_key: type('string').describe('The key of the file that was deleted'),
    file_name: type('string').describe('The name of the file that was deleted'),
    triggered_by: UserSchema.describe('The user that deleted the file and triggered this event'),
  }),
)

export type WebhookFileDeletePayloadSchema = typeof WebhookFileDeletePayloadSchema.infer

export const WebhookFileVersionUpdatePayloadSchema = type(WebhookBasePayloadSchema).and(
  type({
    event_type: "'FILE_VERSION_UPDATE'",
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('UTC ISO 8601 timestamp of when the version was created'),
    'description?': type('string').describe('Description of the version in the version history'),
    file_key: type('string').describe('The key of the file that was updated'),
    file_name: type('string').describe('The name of the file that was updated'),
    triggered_by: UserSchema.describe(
      'The user that created the named version and triggered this event',
    ),
    version_id: type('string').describe('ID of the published version'),
  }),
)

export type WebhookFileVersionUpdatePayloadSchema =
  typeof WebhookFileVersionUpdatePayloadSchema.infer

export const WebhookLibraryPublishPayloadSchema = type(WebhookBasePayloadSchema).and(
  type({
    event_type: "'LIBRARY_PUBLISH'",
    created_components: type(LibraryItemDataSchema)
      .array()
      .describe('Components that were created by the library publish'),
    created_styles: type(LibraryItemDataSchema)
      .array()
      .describe('Styles that were created by the library publish'),
    created_variables: type(LibraryItemDataSchema)
      .array()
      .describe('Variables that were created by the library publish'),
    modified_components: type(LibraryItemDataSchema)
      .array()
      .describe('Components that were modified by the library publish'),
    modified_styles: type(LibraryItemDataSchema)
      .array()
      .describe('Styles that were modified by the library publish'),
    modified_variables: type(LibraryItemDataSchema)
      .array()
      .describe('Variables that were modified by the library publish'),
    deleted_components: type(LibraryItemDataSchema)
      .array()
      .describe('Components that were deleted by the library publish'),
    deleted_styles: type(LibraryItemDataSchema)
      .array()
      .describe('Styles that were deleted by the library publish'),
    deleted_variables: type(LibraryItemDataSchema)
      .array()
      .describe('Variables that were deleted by the library publish'),
    'description?': type('string').describe('Description of the library publish'),
    file_key: type('string').describe('The key of the file that was published'),
    file_name: type('string').describe('The name of the file that was published'),
    library_item: LibraryItemDataSchema.describe('The library item that was published'),
    triggered_by: UserSchema.describe(
      'The user that published the library and triggered this event',
    ),
  }),
)

export type WebhookLibraryPublishPayloadSchema = typeof WebhookLibraryPublishPayloadSchema.infer

export const WebhookFileCommentPayloadSchema = type(WebhookBasePayloadSchema).and(
  type({
    event_type: "'FILE_COMMENT'",
    comment: type(CommentFragmentSchema).array().describe('Contents of the comment itself'),
    comment_id: type('string').describe('Unique identifier for comment'),
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The UTC ISO 8601 time at which the comment was left'),
    file_key: type('string').describe('The key of the file that was commented on'),
    file_name: type('string').describe('The name of the file that was commented on'),
    'mentions?': type(UserSchema).array().describe('Users that were mentioned in the comment'),
    triggered_by: UserSchema.describe('The user that made the comment and triggered this event'),
  }),
)

export type WebhookFileCommentPayloadSchema = typeof WebhookFileCommentPayloadSchema.infer

export const DevResourceSchema = type({
  id: type('string').describe('Unique identifier of the dev resource'),
  name: type('string').describe('The name of the dev resource.'),
  url: type('string').describe('The URL of the dev resource.'),
  file_key: type('string').describe('The file key where the dev resource belongs.'),
  node_id: type('string').describe('The target node to attach the dev resource to.'),
}).describe('A dev resource in a file')

export type DevResourceSchema = typeof DevResourceSchema.infer

export const WebhookDevModeStatusUpdatePayloadSchema = type(WebhookBasePayloadSchema).and(
  type({
    event_type: "'DEV_MODE_STATUS_UPDATE'",
    file_key: type('string').describe('The key of the file that was updated'),
    file_name: type('string').describe('The name of the file that was updated'),
    node_id: type('string').describe(
      'The id of the node where the Dev Mode status changed. For example, "43:2"',
    ),
    related_links: type(DevResourceSchema)
      .array()
      .describe('An array of related links that have been applied to the layer in the file'),
    status: type('string').describe(
      'The Dev Mode status. Either "NONE", "READY_FOR_DEV", or "COMPLETED"',
    ),
    triggered_by: UserSchema.describe(
      'The user that made the status change and triggered the event',
    ),
  }),
)

export type WebhookDevModeStatusUpdatePayloadSchema =
  typeof WebhookDevModeStatusUpdatePayloadSchema.infer

export const ActivityLogUserEntitySchema = type({
  type: type("'user'").describe('The type of entity.'),
  id: type('string').describe('Unique stable id of the user.'),
  name: type('string').describe('Name of the user.'),
  email: type('string').describe("Email associated with the user's account."),
}).describe('A Figma user')

export type ActivityLogUserEntitySchema = typeof ActivityLogUserEntitySchema.infer

export const LinkAccessSchema = type(
  "'view' | 'edit' | 'org_view' | 'org_edit' | 'inherit'",
).describe('Access policy for users who have the link to the resource.')

export type LinkAccessSchema = typeof LinkAccessSchema.infer

export const ActivityLogFileEntitySchema = type({
  type: type("'file'").describe('The type of entity.'),
  key: type('string').describe('Unique identifier of the file.'),
  name: type('string').describe('Name of the file.'),
  editor_type: type("'figma' | 'figjam'").describe(
    'Indicates if the object is a file on Figma Design or FigJam.',
  ),
  link_access: LinkAccessSchema.describe('Access policy for users who have the link to the file.'),
  proto_link_access: type("'view' | 'org_view' | 'inherit'").describe(
    "Access policy for users who have the link to the file's prototype.",
  ),
}).describe('A Figma Design or FigJam file')

export type ActivityLogFileEntitySchema = typeof ActivityLogFileEntitySchema.infer

export const ActivityLogFileRepoEntitySchema = type({
  type: type("'file_repo'").describe('The type of entity.'),
  id: type('string').describe('Unique identifier of the file branch.'),
  name: type('string').describe('Name of the file.'),
  main_file_key: type('string').describe('Key of the main file.'),
}).describe('A file branch that diverges from and can be merged back into the main file')

export type ActivityLogFileRepoEntitySchema = typeof ActivityLogFileRepoEntitySchema.infer

export const ActivityLogProjectEntitySchema = type({
  type: type("'project'").describe('The type of entity.'),
  id: type('string').describe('Unique identifier of the project.'),
  name: type('string').describe('Name of the project.'),
}).describe('A project that a collection of Figma files are grouped under')

export type ActivityLogProjectEntitySchema = typeof ActivityLogProjectEntitySchema.infer

export const ActivityLogTeamEntitySchema = type({
  type: type("'team'").describe('The type of entity.'),
  id: type('string').describe('Unique identifier of the team.'),
  name: type('string').describe('Name of the team.'),
}).describe('A Figma team that contains multiple users and projects')

export type ActivityLogTeamEntitySchema = typeof ActivityLogTeamEntitySchema.infer

export const ActivityLogWorkspaceEntitySchema = type({
  type: type("'workspace'").describe('The type of entity.'),
  id: type('string').describe('Unique identifier of the workspace.'),
  name: type('string').describe('Name of the workspace.'),
}).describe(
  'Part of the organizational hierarchy of managing files and users within Figma, only available on the Enterprise Plan',
)

export type ActivityLogWorkspaceEntitySchema = typeof ActivityLogWorkspaceEntitySchema.infer

export const ActivityLogOrgEntitySchema = type({
  type: type("'org'").describe('The type of entity.'),
  id: type('string').describe('Unique identifier of the organization.'),
  name: type('string').describe('Name of the organization.'),
}).describe('A Figma organization')

export type ActivityLogOrgEntitySchema = typeof ActivityLogOrgEntitySchema.infer

export const ActivityLogPluginEntitySchema = type({
  type: type("'plugin'").describe('The type of entity.'),
  id: type('string').describe('Unique identifier of the plugin.'),
  name: type('string').describe('Name of the plugin.'),
  editor_type: type("'figma' | 'figjam'").describe(
    'Indicates if the object is a plugin is available on Figma Design or FigJam.',
  ),
}).describe('A Figma plugin')

export type ActivityLogPluginEntitySchema = typeof ActivityLogPluginEntitySchema.infer

export const ActivityLogWidgetEntitySchema = type({
  type: type("'widget'").describe('The type of entity.'),
  id: type('string').describe('Unique identifier of the widget.'),
  name: type('string').describe('Name of the widget.'),
  editor_type: type("'figma' | 'figjam'").describe(
    'Indicates if the object is a widget available on Figma Design or FigJam.',
  ),
}).describe('A Figma widget')

export type ActivityLogWidgetEntitySchema = typeof ActivityLogWidgetEntitySchema.infer

export const ActivityLogSchema = type({
  id: type('string').describe('The ID of the event.'),
  timestamp: type('number').describe('The timestamp of the event in seconds since the Unix epoch.'),
  actor: type(
    type({
      'type?': type("'user'").describe('The type of the user.'),
      'id?': type('string').describe('The ID of the user.'),
      name: type('string').describe(
        'The name of the user. For SCIM events, the value is "SCIM Provider". For official support actions, the value is "Figma Support".',
      ),
      'email?': type('string').describe('The email of the user.'),
    }),
  )
    .or('null')
    .describe('The user who performed the action.'),
  action: type({
    type: type('string').describe('The type of the action.'),
    details: type(type({}))
      .or('null')
      .describe('Metadata of the action. Each action type supports its own metadata attributes.'),
  }).describe('The task or activity the actor performed.'),
  entity: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(type(ActivityLogUserEntitySchema).and({ type: "'user'" })).or(
                  type(ActivityLogFileEntitySchema).and({ type: "'file'" }),
                ),
              ).or(type(ActivityLogFileRepoEntitySchema).and({ type: "'file_repo'" })),
            ).or(type(ActivityLogProjectEntitySchema).and({ type: "'project'" })),
          ).or(type(ActivityLogTeamEntitySchema).and({ type: "'team'" })),
        ).or(type(ActivityLogWorkspaceEntitySchema).and({ type: "'workspace'" })),
      ).or(type(ActivityLogOrgEntitySchema).and({ type: "'org'" })),
    ).or(type(ActivityLogPluginEntitySchema).and({ type: "'plugin'" })),
  )
    .or(type(ActivityLogWidgetEntitySchema).and({ type: "'widget'" }))
    .describe(
      'The resource the actor took the action on. It can be a user, file, project or other resource types.',
    ),
  context: type({
    client_name: type('string | null').describe(
      'The third-party application that triggered the event, if applicable.',
    ),
    ip_address: type('string').describe(
      'The IP address from of the client that sent the event request.',
    ),
    is_figma_support_team_action: type('boolean').describe(
      "If Figma's Support team triggered the event. This is either true or false.",
    ),
    org_id: type('string').describe('The id of the organization where the event took place.'),
    team_id: type('string | null').describe(
      'The id of the team where the event took place -- if this took place in a specific team.',
    ),
  }).describe('Contextual information about the event.'),
}).describe('An event returned by the Activity Logs API.')

export type ActivityLogSchema = typeof ActivityLogSchema.infer

export const DeveloperLogActionSchema = type({
  event_name: type('string').describe(
    'The route path (for REST API requests) or tool name (for MCP server calls).',
  ),
  event_source: type("'rest_api' | 'mcp_server'").describe('The source of the event.'),
}).describe('The API endpoint or tool that was called.')

export type DeveloperLogActionSchema = typeof DeveloperLogActionSchema.infer

export const DeveloperLogActorSchema = type({
  'user_id?': type('string | null').describe(
    'The ID of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
  ),
  'user_name?': type('string | null').describe(
    'The name of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
  ),
  'user_email?': type('string | null').describe(
    'The email of the user who made the request; null for requests made with plan access tokens, as there is no associated user.',
  ),
  token_name: type('string').describe(
    'The name of the token, or the OAuth app name for OAuth tokens.',
  ),
  token_type: type("'developer_token' | 'plan_access_token' | 'oauth_token'").describe(
    'The type of token used for authentication.',
  ),
}).describe('The token used and associated user for the request.')

export type DeveloperLogActorSchema = typeof DeveloperLogActorSchema.infer

export const DeveloperLogResourceSchema = type({
  'id_or_key?': type('string | null').describe(
    'The ID or key of the resource. For files this is the file key; for teams and projects this is the numeric ID. Null for requests without an associated resources (e.g. activity logs).',
  ),
  'name?': type('string | null').describe(
    'The name of the resource; null for requests without an associated resource (e.g. activity logs).',
  ),
  'type?': type("'file' | 'team' | 'project' | null").describe(
    'The type of resource; null for requests without an associated resource (e.g. activity logs).',
  ),
  org_id: type('string').describe(
    'The ID of the organization associated with the request (e.g. that owns the resource).',
  ),
}).describe('The resource accessed by the request.')

export type DeveloperLogResourceSchema = typeof DeveloperLogResourceSchema.infer

export const DeveloperLogContextSchema = type({
  ip_address: type('string').describe('The IP address of the client that made the request.'),
  'city?': type('string | null').describe('The city of the client, if available.'),
  'country_region?': type('string | null').describe('The region of the client, if available.'),
  'country?': type('string | null').describe('The country of the client, if available.'),
}).describe('Context about the request.')

export type DeveloperLogContextSchema = typeof DeveloperLogContextSchema.infer

export const DeveloperLogSchema = type({
  uuid: type('string').describe('The unique identifier of the log entry.'),
  timestamp: type('string').describe('The ISO 8601 timestamp of when the request was made.'),
  action: DeveloperLogActionSchema,
  actor: DeveloperLogActorSchema,
  resource: DeveloperLogResourceSchema,
  context: DeveloperLogContextSchema,
}).describe('A log entry from the Developer Log, representing a REST API or MCP server request.')

export type DeveloperLogSchema = typeof DeveloperLogSchema.infer

export const AiUsageDailyRowSchema = type({
  plan_id: type('string').describe('The id of the plan the usage belongs to.'),
  user_id: type('string').describe('The id of the Figma user that consumed the credits.'),
  'user_email?': type('string | null').describe(
    "The email of the Figma user that consumed the credits, or `null` when the user's email could not be resolved (e.g. a deleted user).",
  ),
  day: type('string').describe(
    'The calendar date (UTC) of the aggregated usage, in `YYYY-MM-DD` format.',
  ),
  editor_type: type(
    "'design' | 'figjam' | 'slides' | 'sites' | 'buzz' | 'make' | 'not_applicable'",
  ).describe(
    'The editor the AI action was associated with. `not_applicable` when the underlying AI action had no associated file.',
  ),
  seat_credits_sum: type('number.integer').describe(
    'The sum of seat-level (per-user-allocated) credits consumed for this day, user, and editor type.',
  ),
  plan_credits_sum: type('number.integer').describe(
    'The sum of plan-level (shared pool) credits consumed for this day, user, and editor type.',
  ),
  'workspace_id?': type('string | null').describe(
    'The id of the workspace the usage was attributed to, or `null` when the usage had no associated workspace.',
  ),
  'workspace_name?': type('string | null').describe(
    'The name of the workspace the usage was attributed to, or `null` when the usage had no associated workspace.',
  ),
  'team_id?': type('string | null').describe(
    'The id of the team the usage was attributed to, or `null` when the usage had no associated team.',
  ),
  'team_name?': type('string | null').describe(
    'The name of the team the usage was attributed to, or `null` when the usage had no associated team.',
  ),
  'license_group_id?': type('string | null').describe(
    'The id of the license group the usage was attributed to, or `null` when the usage had no associated license group.',
  ),
  'license_group_name?': type('string | null').describe(
    'The name of the license group the usage was attributed to, or `null` when the usage had no associated license group.',
  ),
  metering_period_start: type('string').describe(
    'The start of the plan-scoped metering period this usage belongs to, as an RFC 3339 UTC timestamp (e.g. `2026-05-01T00:00:00Z`).',
  ),
  metering_period_end: type('string').describe(
    'The end of the plan-scoped metering period this usage belongs to, as an RFC 3339 UTC timestamp (e.g. `2026-06-01T00:00:00Z`).',
  ),
}).describe('A single per-user, per-day AI credit usage aggregate for the plan.')

export type AiUsageDailyRowSchema = typeof AiUsageDailyRowSchema.infer

export const PaymentStatusSchema = type({
  'type?': type("'UNPAID' | 'PAID' | 'TRIAL'").describe(
    'The current payment status of the user on the resource, as a string enum:\n  \n- `UNPAID`: user has not paid for the resource\n- `PAID`: user has an active purchase on the resource\n- `TRIAL`: user is in the trial period for a subscription resource',
  ),
}).describe("An object describing the user's payment status.")

export type PaymentStatusSchema = typeof PaymentStatusSchema.infer

export const PaymentInformationSchema = type({
  user_id: type('string').describe(
    'The ID of the user whose payment information was queried. Can be used to verify the validity of a response.',
  ),
  resource_id: type('string').describe(
    'The ID of the plugin, widget, or Community file that was queried. Can be used to verify the validity of a response.',
  ),
  resource_type: type("'PLUGIN' | 'WIDGET' | 'COMMUNITY_FILE'").describe(
    'The type of the resource.',
  ),
  payment_status: PaymentStatusSchema,
  'date_of_purchase?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC ISO 8601 timestamp indicating when the user purchased the resource. No value is given if the user has never purchased the resource.\n  \nNote that a value will still be returned if the user had purchased the resource, but no longer has active access to it (e.g. purchase refunded, subscription ended).',
  ),
}).describe(
  "An object describing a user's payment information for a plugin, widget, or Community file.",
)

export type PaymentInformationSchema = typeof PaymentInformationSchema.infer

export const VariableScopeSchema = type
  .enumerated(
    'ALL_SCOPES',
    'TEXT_CONTENT',
    'CORNER_RADIUS',
    'WIDTH_HEIGHT',
    'GAP',
    'ALL_FILLS',
    'FRAME_FILL',
    'SHAPE_FILL',
    'TEXT_FILL',
    'STROKE_COLOR',
    'STROKE_FLOAT',
    'EFFECT_FLOAT',
    'EFFECT_COLOR',
    'OPACITY',
    'COLOR_OPACITY',
    'FONT_FAMILY',
    'FONT_STYLE',
    'FONT_WEIGHT',
    'FONT_SIZE',
    'LINE_HEIGHT',
    'LETTER_SPACING',
    'PARAGRAPH_SPACING',
    'PARAGRAPH_INDENT',
    'FONT_VARIATIONS',
  )
  .describe(
    'Scopes allow a variable to be shown or hidden in the variable picker for various fields. This declutters the Figma UI if you have a large number of variables. Variable scopes are currently supported on `FLOAT`, `STRING`, and `COLOR` variables.\n\n`ALL_SCOPES` is a special scope that means that the variable will be shown in the variable picker for all variable fields. If `ALL_SCOPES` is set, no additional scopes can be set.\n\n`ALL_FILLS` is a special scope that means that the variable will be shown in the variable picker for all fill fields. If `ALL_FILLS` is set, no additional fill scopes can be set.\n\nValid scopes for `FLOAT` variables:\n- `ALL_SCOPES`\n- `TEXT_CONTENT`\n- `WIDTH_HEIGHT`\n- `GAP`\n- `STROKE_FLOAT`\n- `EFFECT_FLOAT`\n- `OPACITY`\n- `COLOR_OPACITY`\n- `FONT_WEIGHT`\n- `FONT_SIZE`\n- `LINE_HEIGHT`\n- `LETTER_SPACING`\n- `PARAGRAPH_SPACING`\n- `PARAGRAPH_INDENT`\n\n`OPACITY` corresponds to layer opacity, while `COLOR_OPACITY` corresponds to the opacity channel of a color.\n\nValid scopes for `STRING` variables:\n- `ALL_SCOPES`\n- `TEXT_CONTENT`\n- `FONT_FAMILY`\n- `FONT_STYLE`\n\nValid scopes for `COLOR` variables:\n- `ALL_SCOPES`\n- `ALL_FILLS`\n- `FRAME_FILL`\n- `SHAPE_FILL`\n- `TEXT_FILL`\n- `STROKE_COLOR`\n- `EFFECT_COLOR`',
  )

export type VariableScopeSchema = typeof VariableScopeSchema.infer

export const VariableCodeSyntaxSchema = type({
  'WEB?': 'string',
  'ANDROID?': 'string',
  'iOS?': 'string',
}).describe(
  'An object containing platform-specific code syntax definitions for a variable. All platforms are optional.',
)

export type VariableCodeSyntaxSchema = typeof VariableCodeSyntaxSchema.infer

export const VariableComposedColorSchema = type(
  type({ color: type(RGBSchema).or(RGBASchema), opacity: VariableAliasSchema }),
)
  .or(type({ color: VariableAliasSchema, opacity: type('number').or(VariableAliasSchema) }))
  .describe('A color with an independently authored opacity.')

export type VariableComposedColorSchema = typeof VariableComposedColorSchema.infer

export const VariableValueSchema = type(
  type(
    type(
      type(type(type(type('boolean').or('number')).or('string')).or(RGBSchema)).or(RGBASchema),
    ).or(VariableAliasSchema),
  ).or(VariableComposedColorSchema),
)
  .or('null')
  .describe(
    "The value for the variable. The value must match the variable's type. If setting to a variable alias, the alias must resolve to this type. If overriding a value, the value type must match the variable's type. If removing an overridden value, the value must be `null`.",
  )

export type VariableValueSchema = typeof VariableValueSchema.infer

export const LocalVariableCollectionSchema = type({
  id: type('string').describe('The unique identifier of this variable collection.'),
  name: type('string').describe('The name of this variable collection.'),
  key: type('string').describe('The key of this variable collection.'),
  modes: type(
    type({
      modeId: type('string').describe('The unique identifier of this mode.'),
      'parentModeId?': type('string').describe(
        "The unique identifier of this mode's parent mode from the parent variable collection. This will be `undefined` if this mode does not inherit from a parent mode.",
      ),
      name: type('string').describe('The name of this mode.'),
    }),
  )
    .array()
    .describe('The modes of this variable collection.'),
  defaultModeId: type('string').describe('The id of the default mode.'),
  remote: type('boolean').describe('Whether this variable collection is remote.'),
  'isExtension?': type('boolean').describe(
    'Whether this variable collection is an extension of another variable collection.',
  ),
  'parentVariableCollectionId?': type('string').describe(
    'The id of the parent variable collection that this variable collection is an extension of. If this variable collection is not an extension, this value will be `undefined`.',
  ),
  'rootVariableCollectionId?': type('string').describe(
    "The id of the root variable collection in the extension chain. This is the ID of the original (non-extended) collection at the top of the parent chain. For example, if Collection C extends B which extends A (root), then `rootVariableCollectionId` is A's ID. If this variable collection is not an extension, this value will be `undefined`.",
  ),
  'variableOverrides?': type({ '[string]': type({ '[string]': VariableValueSchema }) }).describe(
    'The overrides for the variables in this variable collection as a map of variable ids to a map of mode ids to variable values.',
  ),
  hiddenFromPublishing: type('boolean').describe(
    'Whether this variable collection is hidden when publishing the current file as a library.',
  ),
  variableIds: type('string[]').describe(
    'The ids of the variables in the collection. Note that the order of these variables is roughly the same as what is shown in Figma Design, however it does not account for groups. As a result, the order of these variables may not exactly reflect the exact ordering and grouping shown in the authoring UI.',
  ),
}).describe('A grouping of related Variable objects each with the same modes.')

export type LocalVariableCollectionSchema = typeof LocalVariableCollectionSchema.infer

export const LocalVariableSchema = type({
  id: type('string').describe('The unique identifier of this variable.'),
  name: type('string').describe('The name of this variable.'),
  key: type('string').describe('The key of this variable.'),
  variableCollectionId: type('string').describe(
    'The id of the variable collection that contains this variable.',
  ),
  resolvedType: VariableResolvedDataTypeSchema.describe('The resolved type of the variable.'),
  valuesByMode: type({
    '[string]': type(
      type(type(type(type('boolean').or('number')).or('string')).or(RGBASchema)).or(
        VariableAliasSchema,
      ),
    ).or(VariableComposedColorSchema),
  }).describe('The values for each mode of this variable.'),
  remote: type('boolean').describe('Whether this variable is remote.'),
  description: type('string').describe('The description of this variable.'),
  hiddenFromPublishing: type('boolean').describe(
    'Whether this variable is hidden when publishing the current file as a library.\n\nIf the parent `VariableCollection` is marked as `hiddenFromPublishing`, then this variable will also be hidden from publishing via the UI. `hiddenFromPublishing` is independently toggled for a variable and collection. However, both must be true for a given variable to be publishable.',
  ),
  scopes: type(VariableScopeSchema)
    .array()
    .describe(
      'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.\n\nSetting scopes for a variable does not prevent that variable from being bound in other scopes (for example, via the Plugin API). This only limits the variables that are shown in pickers within the Figma UI.',
    ),
  codeSyntax: VariableCodeSyntaxSchema,
  'deletedButReferenced?': type('boolean').describe(
    'Indicates that the variable was deleted in the editor, but the document may still contain references to the variable. References to the variable may exist through bound values or variable aliases.',
  ),
}).describe(
  'A Variable is a single design token that defines values for each of the modes in its VariableCollection. These values can be applied to various kinds of design properties.',
)

export type LocalVariableSchema = typeof LocalVariableSchema.infer

export const PublishedVariableCollectionSchema = type({
  id: type('string').describe('The unique identifier of this variable collection.'),
  subscribed_id: type('string').describe(
    'The ID of the variable collection that is used by subscribing files. This ID changes every time the variable collection is modified and published.',
  ),
  name: type('string').describe('The name of this variable collection.'),
  key: type('string').describe('The key of this variable collection.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC ISO 8601 time at which the variable collection was last updated.\n\nThis timestamp will change any time a variable in the collection is changed.',
  ),
}).describe('A grouping of related Variable objects each with the same modes.')

export type PublishedVariableCollectionSchema = typeof PublishedVariableCollectionSchema.infer

export const PublishedVariableSchema = type({
  id: type('string').describe('The unique identifier of this variable.'),
  subscribed_id: type('string').describe(
    'The ID of the variable that is used by subscribing files. This ID changes every time the variable is modified and published.',
  ),
  name: type('string').describe('The name of this variable.'),
  key: type('string').describe('The key of this variable.'),
  variableCollectionId: type('string').describe(
    'The id of the variable collection that contains this variable.',
  ),
  resolvedDataType: VariableResolvedDataTypeSchema.describe('The resolved type of the variable.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC ISO 8601 time at which the variable was last updated.'),
}).describe(
  'A Variable is a single design token that defines values for each of the modes in its VariableCollection. These values can be applied to various kinds of design properties.',
)

export type PublishedVariableSchema = typeof PublishedVariableSchema.infer

export const VariableCollectionCreateSchema = type({
  action: type("'CREATE'").describe('The action to perform for the variable collection.'),
  'id?': type('string').describe('A temporary id for this variable collection.'),
  name: type('string').describe('The name of this variable collection.'),
  'initialModeId?': type('string').describe(
    'The initial mode refers to the mode that is created by default. You can set a temporary id here, in order to reference this mode later in this request.',
  ),
  'hiddenFromPublishing?': type('boolean').describe(
    'Whether this variable collection is hidden when publishing the current file as a library.',
  ),
  'parentVariableCollectionId?': type('string').describe(
    'The id of the parent variable collection that this variable collection is extending from.',
  ),
  'initialModeIdToParentModeIdMapping?': type({ '[string]': 'string' }).describe(
    'Maps inherited modes from the parent variable collection to the initial mode ids on the extended variable collection.',
  ),
}).describe('An object that contains details about creating a `VariableCollection`.')

export type VariableCollectionCreateSchema = typeof VariableCollectionCreateSchema.infer

export const VariableCollectionUpdateSchema = type({
  action: type("'UPDATE'").describe('The action to perform for the variable collection.'),
  id: type('string').describe('The id of the variable collection to update.'),
  'name?': type('string').describe('The name of this variable collection.'),
  'hiddenFromPublishing?': type('boolean').describe(
    'Whether this variable collection is hidden when publishing the current file as a library.',
  ),
}).describe('An object that contains details about updating a `VariableCollection`.')

export type VariableCollectionUpdateSchema = typeof VariableCollectionUpdateSchema.infer

export const VariableCollectionDeleteSchema = type({
  action: type("'DELETE'").describe('The action to perform for the variable collection.'),
  id: type('string').describe('The id of the variable collection to delete.'),
}).describe('An object that contains details about deleting a `VariableCollection`.')

export type VariableCollectionDeleteSchema = typeof VariableCollectionDeleteSchema.infer

export const VariableCollectionChangeSchema = type(
  type(type(VariableCollectionCreateSchema).and({ action: "'CREATE'" })).or(
    type(VariableCollectionUpdateSchema).and({ action: "'UPDATE'" }),
  ),
).or(type(VariableCollectionDeleteSchema).and({ action: "'DELETE'" }))

export type VariableCollectionChangeSchema = typeof VariableCollectionChangeSchema.infer

export const VariableModeCreateSchema = type({
  action: type("'CREATE'").describe('The action to perform for the variable mode.'),
  'id?': type('string').describe('A temporary id for this variable mode.'),
  name: type('string').describe('The name of this variable mode.'),
  variableCollectionId: type('string').describe(
    'The variable collection that will contain the mode. You can use the temporary id of a variable collection. New modes cannot be created on extended collections.',
  ),
}).describe('An object that contains details about creating a `VariableMode`.')

export type VariableModeCreateSchema = typeof VariableModeCreateSchema.infer

export const VariableModeUpdateSchema = type({
  action: type("'UPDATE'").describe('The action to perform for the variable mode.'),
  id: type('string').describe('The id of the variable mode to update.'),
  'name?': type('string').describe('The name of this variable mode.'),
  variableCollectionId: type('string').describe(
    'The variable collection that contains the mode. Modes cannot be updated on extended collections.',
  ),
}).describe('An object that contains details about updating a `VariableMode`.')

export type VariableModeUpdateSchema = typeof VariableModeUpdateSchema.infer

export const VariableModeDeleteSchema = type({
  action: type("'DELETE'").describe('The action to perform for the variable mode.'),
  id: type('string').describe(
    'The id of the variable mode to delete. Modes cannot be deleted on extended collections unless its parent mode has been deleted.',
  ),
}).describe('An object that contains details about deleting a `VariableMode`.')

export type VariableModeDeleteSchema = typeof VariableModeDeleteSchema.infer

export const VariableModeChangeSchema = type(
  type(type(VariableModeCreateSchema).and({ action: "'CREATE'" })).or(
    type(VariableModeUpdateSchema).and({ action: "'UPDATE'" }),
  ),
).or(type(VariableModeDeleteSchema).and({ action: "'DELETE'" }))

export type VariableModeChangeSchema = typeof VariableModeChangeSchema.infer

export const VariableCreateSchema = type({
  action: type("'CREATE'").describe('The action to perform for the variable.'),
  'id?': type('string').describe('A temporary id for this variable.'),
  name: type('string').describe('The name of this variable.'),
  variableCollectionId: type('string').describe(
    'The variable collection that will contain the variable. You can use the temporary id of a variable collection.',
  ),
  resolvedType: VariableResolvedDataTypeSchema.describe('The resolved type of the variable.'),
  'description?': type('string').describe('The description of this variable.'),
  'hiddenFromPublishing?': type('boolean').describe(
    'Whether this variable is hidden when publishing the current file as a library.',
  ),
  'scopes?': type(VariableScopeSchema)
    .array()
    .describe(
      'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.',
    ),
  'codeSyntax?': VariableCodeSyntaxSchema,
}).describe('An object that contains details about creating a `Variable`.')

export type VariableCreateSchema = typeof VariableCreateSchema.infer

export const VariableUpdateSchema = type({
  action: type("'UPDATE'").describe('The action to perform for the variable.'),
  id: type('string').describe('The id of the variable to update.'),
  'name?': type('string').describe('The name of this variable.'),
  'description?': type('string').describe('The description of this variable.'),
  'hiddenFromPublishing?': type('boolean').describe(
    'Whether this variable is hidden when publishing the current file as a library.',
  ),
  'scopes?': type(VariableScopeSchema)
    .array()
    .describe(
      'An array of scopes in the UI where this variable is shown. Setting this property will show/hide this variable in the variable picker UI for different fields.',
    ),
  'codeSyntax?': VariableCodeSyntaxSchema,
}).describe('An object that contains details about updating a `Variable`.')

export type VariableUpdateSchema = typeof VariableUpdateSchema.infer

export const VariableDeleteSchema = type({
  action: type("'DELETE'").describe('The action to perform for the variable.'),
  id: type('string').describe('The id of the variable to delete.'),
}).describe('An object that contains details about deleting a `Variable`.')

export type VariableDeleteSchema = typeof VariableDeleteSchema.infer

export const VariableChangeSchema = type(
  type(type(VariableCreateSchema).and({ action: "'CREATE'" })).or(
    type(VariableUpdateSchema).and({ action: "'UPDATE'" }),
  ),
).or(type(VariableDeleteSchema).and({ action: "'DELETE'" }))

export type VariableChangeSchema = typeof VariableChangeSchema.infer

export const VariableModeValueSchema = type({
  variableId: type('string').describe(
    'The target variable. You can use the temporary id of a variable.',
  ),
  modeId: type('string').describe(
    'Must correspond to a mode in the variable collection that contains the target variable.',
  ),
  value: VariableValueSchema,
}).describe(
  'An object that represents a value for a given mode of a variable. All properties are required.',
)

export type VariableModeValueSchema = typeof VariableModeValueSchema.infer

export const LibraryAnalyticsComponentActionsByAssetSchema = type({
  week: type('string').describe('The date in ISO 8601 format. e.g. 2023-12-13'),
  component_key: type('string').describe('Unique, stable id of the component.'),
  component_name: type('string').describe('Name of the component.'),
  'component_set_key?': type('string').describe(
    'Unique, stable id of the component set that this component belongs to.',
  ),
  'component_set_name?': type('string').describe(
    'Name of the component set that this component belongs to.',
  ),
  detachments: type('number').describe('The number of detach events for this period.'),
  insertions: type('number').describe('The number of insertion events for this period.'),
}).describe('Library analytics component actions data broken down by asset.')

export type LibraryAnalyticsComponentActionsByAssetSchema =
  typeof LibraryAnalyticsComponentActionsByAssetSchema.infer

export const LibraryAnalyticsComponentActionsByTeamSchema = type({
  week: type('string').describe('The date in ISO 8601 format. e.g. 2023-12-13'),
  team_name: type('string').describe('The name of the team using the library.'),
  'workspace_name?': type('string').describe('The name of the workspace that the team belongs to.'),
  detachments: type('number').describe('The number of detach events for this period.'),
  insertions: type('number').describe('The number of insertion events for this period.'),
}).describe('Library analytics action data broken down by team.')

export type LibraryAnalyticsComponentActionsByTeamSchema =
  typeof LibraryAnalyticsComponentActionsByTeamSchema.infer

export const LibraryAnalyticsComponentUsagesByAssetSchema = type({
  component_key: type('string').describe('Unique, stable id of the component.'),
  component_name: type('string').describe('Name of the component.'),
  'component_set_key?': type('string').describe(
    'Unique, stable id of the component set that this component belongs to.',
  ),
  'component_set_name?': type('string').describe(
    'Name of the component set that this component belongs to.',
  ),
  usages: type('number').describe(
    'The number of instances of the component within the organization.',
  ),
  teams_using: type('number').describe(
    'The number of teams using the component within the organization.',
  ),
  files_using: type('number').describe(
    'The number of files using the component within the organization.',
  ),
}).describe('Library analytics component usage data broken down by component.')

export type LibraryAnalyticsComponentUsagesByAssetSchema =
  typeof LibraryAnalyticsComponentUsagesByAssetSchema.infer

export const LibraryAnalyticsComponentUsagesByFileSchema = type({
  file_name: type('string').describe('The name of the file using the library.'),
  team_name: type('string').describe('The name of the team the file belongs to.'),
  'workspace_name?': type('string').describe('The name of the workspace that the file belongs to.'),
  usages: type('number').describe(
    'The number of component instances from the library used within the file.',
  ),
}).describe('Library analytics component usage data broken down by file.')

export type LibraryAnalyticsComponentUsagesByFileSchema =
  typeof LibraryAnalyticsComponentUsagesByFileSchema.infer

export const LibraryAnalyticsStyleActionsByAssetSchema = type({
  week: type('string').describe('The date in ISO 8601 format. e.g. 2023-12-13'),
  style_key: type('string').describe('Unique, stable id of the style.'),
  style_name: type('string').describe('The name of the style.'),
  style_type: type('string').describe('The type of the style.'),
  detachments: type('number').describe('The number of detach events for this period.'),
  insertions: type('number').describe('The number of insertion events for this period.'),
}).describe('Library analytics style actions data broken down by asset.')

export type LibraryAnalyticsStyleActionsByAssetSchema =
  typeof LibraryAnalyticsStyleActionsByAssetSchema.infer

export const LibraryAnalyticsStyleActionsByTeamSchema = type({
  week: type('string').describe('The date in ISO 8601 format. e.g. 2023-12-13'),
  team_name: type('string').describe('The name of the team using the library.'),
  'workspace_name?': type('string').describe('The name of the workspace that the team belongs to.'),
  detachments: type('number').describe('The number of detach events for this period.'),
  insertions: type('number').describe('The number of insertion events for this period.'),
}).describe('Library analytics style action data broken down by team.')

export type LibraryAnalyticsStyleActionsByTeamSchema =
  typeof LibraryAnalyticsStyleActionsByTeamSchema.infer

export const LibraryAnalyticsStyleUsagesByAssetSchema = type({
  style_key: type('string').describe('Unique, stable id of the style.'),
  style_name: type('string').describe('The name of the style.'),
  style_type: type('string').describe('The type of the style.'),
  usages: type('number').describe('The number of usages of the style within the organization.'),
  teams_using: type('number').describe(
    'The number of teams using the style within the organization.',
  ),
  files_using: type('number').describe(
    'The number of files using the style within the organization.',
  ),
}).describe('Library analytics style usage data broken down by component.')

export type LibraryAnalyticsStyleUsagesByAssetSchema =
  typeof LibraryAnalyticsStyleUsagesByAssetSchema.infer

export const LibraryAnalyticsStyleUsagesByFileSchema = type({
  file_name: type('string').describe('The name of the file using the library.'),
  team_name: type('string').describe('The name of the team the file belongs to.'),
  'workspace_name?': type('string').describe('The name of the workspace that the file belongs to.'),
  usages: type('number').describe(
    'The number of times styles from this library are used within the file.',
  ),
}).describe('Library analytics style usage data broken down by file.')

export type LibraryAnalyticsStyleUsagesByFileSchema =
  typeof LibraryAnalyticsStyleUsagesByFileSchema.infer

export const LibraryAnalyticsVariableActionsByAssetSchema = type({
  week: type('string').describe('The date in ISO 8601 format. e.g. 2023-12-13'),
  variable_key: type('string').describe('Unique, stable id of the variable.'),
  variable_name: type('string').describe('The name of the variable.'),
  variable_type: type('string').describe('The type of the variable.'),
  collection_key: type('string').describe(
    'Unique, stable id of the collection the variable belongs to.',
  ),
  collection_name: type('string').describe('The name of the collection the variable belongs to.'),
  detachments: type('number').describe('The number of detach events for this period.'),
  insertions: type('number').describe('The number of insertion events for this period.'),
}).describe('Library analytics variable actions data broken down by asset.')

export type LibraryAnalyticsVariableActionsByAssetSchema =
  typeof LibraryAnalyticsVariableActionsByAssetSchema.infer

export const LibraryAnalyticsVariableActionsByTeamSchema = type({
  week: type('string').describe('The date in ISO 8601 format. e.g. 2023-12-13'),
  team_name: type('string').describe('The name of the team using the library.'),
  'workspace_name?': type('string').describe('The name of the workspace that the team belongs to.'),
  detachments: type('number').describe('The number of detach events for this period.'),
  insertions: type('number').describe('The number of insertion events for this period.'),
}).describe('Library analytics variable action data broken down by team.')

export type LibraryAnalyticsVariableActionsByTeamSchema =
  typeof LibraryAnalyticsVariableActionsByTeamSchema.infer

export const LibraryAnalyticsVariableUsagesByAssetSchema = type({
  variable_key: type('string').describe('Unique, stable id of the variable.'),
  variable_name: type('string').describe('The name of the variable.'),
  variable_type: type('string').describe('The type of the variable.'),
  collection_key: type('string').describe(
    'Unique, stable id of the collection the variable belongs to.',
  ),
  collection_name: type('string').describe('The name of the collection the variable belongs to.'),
  usages: type('number').describe('The number of usages of the variable within the organization.'),
  teams_using: type('number').describe(
    'The number of teams using the variable within the organization.',
  ),
  files_using: type('number').describe(
    'The number of files using the variable within the organization.',
  ),
}).describe('Library analytics variable usage data broken down by component.')

export type LibraryAnalyticsVariableUsagesByAssetSchema =
  typeof LibraryAnalyticsVariableUsagesByAssetSchema.infer

export const LibraryAnalyticsVariableUsagesByFileSchema = type({
  file_name: type('string').describe('The name of the file using the library.'),
  team_name: type('string').describe('The name of the team the file belongs to.'),
  'workspace_name?': type('string').describe('The name of the workspace that the file belongs to.'),
  usages: type('number').describe(
    'The number of times variables from this library are used within the file.',
  ),
}).describe('Library analytics variable usage data broken down by file.')

export type LibraryAnalyticsVariableUsagesByFileSchema =
  typeof LibraryAnalyticsVariableUsagesByFileSchema.infer

export const ResponsePaginationSchema = type({
  'prev_page?': type('string').describe('A URL that calls the previous page of the response.'),
  'next_page?': type('string').describe('A URL that calls the next page of the response.'),
}).describe(
  'If pagination is needed due to the length of the response, identifies the next and previous pages.',
)

export type ResponsePaginationSchema = typeof ResponsePaginationSchema.infer

export const ResponseCursorSchema = type({ 'before?': 'number', 'after?': 'number' }).describe(
  'Pagination cursor',
)

export type ResponseCursorSchema = typeof ResponseCursorSchema.infer

export const ErrorResponsePayloadWithErrMessageSchema = type({
  status: type('number').describe('Status code'),
  err: type('string').describe('A string describing the error'),
}).describe('A response indicating an error occurred.')

export type ErrorResponsePayloadWithErrMessageSchema =
  typeof ErrorResponsePayloadWithErrMessageSchema.infer

export const ErrorResponsePayloadWithErrorBooleanSchema = type({
  error: type('true').describe('For erroneous requests, this value is always `true`.'),
  status: type('number').describe('Status code'),
  message: type('string').describe('A string describing the error'),
}).describe('A response indicating an error occurred.')

export type ErrorResponsePayloadWithErrorBooleanSchema =
  typeof ErrorResponsePayloadWithErrorBooleanSchema.infer

export const RoleSchema = type("'owner' | 'editor' | 'viewer'").describe(
  'The role of the user making the API request in relation to the resource.',
)

export type RoleSchema = typeof RoleSchema.infer

export const CreateTeamRequestSchema = type({
  name: type('string').describe('The name of the team.'),
  'description?': type('string | null').describe('A description of the team.'),
  sharing_audience_control: type(
    "'org_view' | 'org_edit' | 'invite_only' | 'workspace_view' | 'workspace_edit'",
  ).describe(
    'The audience that can discover and join the team. Workspace audiences require a workspace_id.',
  ),
  'org_discoverability?': type("'hidden' | 'discoverable' | null").describe(
    'Whether organization members can discover an invite-only team. Required for invite_only and not accepted for other audiences.',
  ),
  'workspace_id?': type('string | null').describe(
    'The workspace in which to create the team. Required for workspace audiences.',
  ),
  '+': 'reject',
}).describe('Properties for the team to create.')

export type CreateTeamRequestSchema = typeof CreateTeamRequestSchema.infer

export const InviteTeamMembersRequestSchema = type({
  emails: type('string.email[]')
    .and(type('1 <= unknown[] <= 99'))
    .describe('The email addresses to invite.'),
  role: type("'viewer' | 'editor' | 'admin'").describe(
    'The role to grant each invited member. Existing roles are never downgraded.',
  ),
  '+': 'reject',
}).describe('Members to invite to a team and the role to assign them.')

export type InviteTeamMembersRequestSchema = typeof InviteTeamMembersRequestSchema.infer

export const TeamSchema = type({
  id: type('string').describe('The unique identifier of the team.'),
  name: type('string').describe('The name of the team.'),
  description: type('string | null').describe('A description of the team.'),
  sharing_audience_control: type(
    "'org_view' | 'org_edit' | 'invite_only' | 'workspace_view' | 'workspace_edit'",
  ).describe('The audience that can discover and join the team.'),
  org_discoverability: type("'hidden' | 'discoverable' | null").describe(
    'Whether organization members can discover an invite-only team.',
  ),
  workspace_id: type('string | null').describe('The workspace containing the team.'),
  owner_user_id: type('string | null').describe('The ID of the user who owns the team.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the team was created.'),
}).describe('A Figma team.')

export type TeamSchema = typeof TeamSchema.infer

import { type } from 'arktype'

export const OrderHeaderSchema = type({
  id: 'string.uuid',
  numberOfLineItems: 'number.integer >= 0',
  orderNumber: 'string',
  orderStatus: "'Active' | 'Cancelled' | 'Completed'",
})

export type OrderHeaderSchema = typeof OrderHeaderSchema.infer

export const PaginationLinksSchema = type({
  'first?': type({ 'href?': 'string' }),
  'last?': type({ 'href?': 'string' }),
  next: type({ 'href?': 'string' }),
  'prev?': type({ 'href?': 'string' }),
})

export type PaginationLinksSchema = typeof PaginationLinksSchema.infer

export const OrderLineItemSchema = type({
  'changeable?': 'boolean',
  id: 'string.uuid',
  orderLineItemNumber: 'number >= 0',
  orderLineItemStatus:
    "'Cancelled' | 'Completed' | 'Confirmed' | 'Pending' | 'ProductionCompleted' | 'ShipmentCompleted'",
  'quantities?': type(
    type({
      'quantityContext?': "'Confirmed' | 'Invoiced' | 'Ordered' | 'Produced' | 'Shipped'",
      'quantityType?':
        "'Area' | 'Count' | 'GrossWeight' | 'Length' | 'NetNetWeight' | 'NetWeight' | 'NominalWeight' | 'TareWeight'",
      'quantityUOM?': type.enumerated(
        'Bale',
        'Box',
        'Centimeter',
        'Decimeter',
        'Foot',
        'Gram',
        'HundredPounds',
        'Inch',
        'Kilogram',
        'Kilometer',
        'Meter',
        'MetricTon',
        'Millimeter',
        'Package',
        'PalletUnit',
        'Piece',
        'Pound',
        'PulpUnit',
        'Ream',
        'Reel',
        'Sheet',
        'ShortTon',
        'Skid',
        'SquareDecimeter',
        'SquareFoot',
        'SquareInch',
        'SquareMeter',
        'ThousandPieces',
        'ThousandSquareCentimeters',
        'ThousandSquareFeet',
        'ThousandSquareInches',
        'Yard',
      ),
      'quantityValue?': 'number',
    }),
  ).array(),
})

export type OrderLineItemSchema = typeof OrderLineItemSchema.infer

export const OrderSchema = type(OrderHeaderSchema).and(
  type({ 'links?': PaginationLinksSchema, 'orderLineItems?': type(OrderLineItemSchema).array() }),
)

export type OrderSchema = typeof OrderSchema.infer

export const GetOrderSchema = OrderSchema

export type GetOrderSchema = typeof GetOrderSchema.infer

export const ListOfOrdersSchema = type({
  'links?': PaginationLinksSchema,
  'orders?': type(OrderHeaderSchema).array(),
})

export type ListOfOrdersSchema = typeof ListOfOrdersSchema.infer

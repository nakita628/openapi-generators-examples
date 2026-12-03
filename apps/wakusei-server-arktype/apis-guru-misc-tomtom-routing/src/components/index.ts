import { type } from 'arktype'

export const CalculateReachableRangePostDataParametersSchema = type({
  'allowVignette?': 'string[]',
  'avoidAreas?': type({
    'rectangles?': type(
      type({
        'northEastCorner?': type({ 'latitude?': 'string', 'longitude?': 'string' }),
        'southWestCorner?': type({ 'latitude?': 'string', 'longitude?': 'string' }),
      }),
    ).array(),
  }),
  'avoidVignette?': 'string[]',
})

export type CalculateReachableRangePostDataParametersSchema =
  typeof CalculateReachableRangePostDataParametersSchema.infer

export const CalculateRoutePostDataParametersSchema = type({
  'allowVignette?': 'string[]',
  'avoidAreas?': type({
    'rectangles?': type(
      type({
        'northEastCorner?': type({ 'latitude?': 'string', 'longitude?': 'string' }),
        'southWestCorner?': type({ 'latitude?': 'string', 'longitude?': 'string' }),
      }),
    ).array(),
  }),
  'avoidVignette?': 'string[]',
  'supportingPoints?': type(type({ 'latitude?': 'string', 'longitude?': 'string' })).array(),
})

export type CalculateRoutePostDataParametersSchema =
  typeof CalculateRoutePostDataParametersSchema.infer

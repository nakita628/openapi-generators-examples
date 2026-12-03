import { Schema } from 'effect'

export const CalculateReachableRangePostDataParametersSchema = Schema.Struct({
  allowVignette: Schema.optionalKey(Schema.Array(Schema.String)),
  avoidAreas: Schema.optionalKey(
    Schema.Struct({
      rectangles: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            northEastCorner: Schema.optionalKey(
              Schema.Struct({
                latitude: Schema.optionalKey(Schema.String),
                longitude: Schema.optionalKey(Schema.String),
              }),
            ),
            southWestCorner: Schema.optionalKey(
              Schema.Struct({
                latitude: Schema.optionalKey(Schema.String),
                longitude: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
      ),
    }),
  ),
  avoidVignette: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
    {
      avoidAreas: {
        rectangles: [
          {
            northEastCorner: { latitude: 48.90309, longitude: 2.41115 },
            southWestCorner: { latitude: 48.81851, longitude: 2.26593 },
          },
        ],
      },
      avoidVignette: ['AUS', 'CHE'],
      supportingPoints: [
        { latitude: 52.5093, longitude: 13.42936 },
        { latitude: 52.50844, longitude: 13.42859 },
      ],
    },
  ],
})

export type CalculateReachableRangePostDataParametersSchema = Schema.Schema.Type<
  typeof CalculateReachableRangePostDataParametersSchema
>

export const CalculateRoutePostDataParametersSchema = Schema.Struct({
  allowVignette: Schema.optionalKey(Schema.Array(Schema.String)),
  avoidAreas: Schema.optionalKey(
    Schema.Struct({
      rectangles: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            northEastCorner: Schema.optionalKey(
              Schema.Struct({
                latitude: Schema.optionalKey(Schema.String),
                longitude: Schema.optionalKey(Schema.String),
              }),
            ),
            southWestCorner: Schema.optionalKey(
              Schema.Struct({
                latitude: Schema.optionalKey(Schema.String),
                longitude: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
      ),
    }),
  ),
  avoidVignette: Schema.optionalKey(Schema.Array(Schema.String)),
  supportingPoints: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        latitude: Schema.optionalKey(Schema.String),
        longitude: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      avoidAreas: {
        rectangles: [
          {
            northEastCorner: { latitude: 48.90309, longitude: 2.41115 },
            southWestCorner: { latitude: 48.81851, longitude: 2.26593 },
          },
        ],
      },
      avoidVignette: ['AUS', 'CHE'],
      supportingPoints: [
        { latitude: 52.5093, longitude: 13.42936 },
        { latitude: 52.50844, longitude: 13.42859 },
      ],
    },
  ],
})

export type CalculateRoutePostDataParametersSchema = Schema.Schema.Type<
  typeof CalculateRoutePostDataParametersSchema
>

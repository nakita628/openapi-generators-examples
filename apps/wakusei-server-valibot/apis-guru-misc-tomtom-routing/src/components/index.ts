import * as v from 'valibot'

export const CalculateReachableRangePostDataParametersSchema = v.pipe(
  v.partial(
    v.object({
      allowVignette: v.array(v.string()),
      avoidAreas: v.partial(
        v.object({
          rectangles: v.array(
            v.partial(
              v.object({
                northEastCorner: v.partial(
                  v.object({ latitude: v.string(), longitude: v.string() }),
                ),
                southWestCorner: v.partial(
                  v.object({ latitude: v.string(), longitude: v.string() }),
                ),
              }),
            ),
          ),
        }),
      ),
      avoidVignette: v.array(v.string()),
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type CalculateReachableRangePostDataParametersSchema = v.InferOutput<
  typeof CalculateReachableRangePostDataParametersSchema
>

export const CalculateRoutePostDataParametersSchema = v.pipe(
  v.partial(
    v.object({
      allowVignette: v.array(v.string()),
      avoidAreas: v.partial(
        v.object({
          rectangles: v.array(
            v.partial(
              v.object({
                northEastCorner: v.partial(
                  v.object({ latitude: v.string(), longitude: v.string() }),
                ),
                southWestCorner: v.partial(
                  v.object({ latitude: v.string(), longitude: v.string() }),
                ),
              }),
            ),
          ),
        }),
      ),
      avoidVignette: v.array(v.string()),
      supportingPoints: v.array(
        v.partial(v.object({ latitude: v.string(), longitude: v.string() })),
      ),
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type CalculateRoutePostDataParametersSchema = v.InferOutput<
  typeof CalculateRoutePostDataParametersSchema
>

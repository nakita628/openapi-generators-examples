import * as z from 'zod'

export const CalculateReachableRangePostDataParametersSchema = z
  .object({
    allowVignette: z.array(z.string()).exactOptional(),
    avoidAreas: z
      .object({
        rectangles: z
          .array(
            z.object({
              northEastCorner: z
                .object({
                  latitude: z.string().exactOptional(),
                  longitude: z.string().exactOptional(),
                })
                .exactOptional(),
              southWestCorner: z
                .object({
                  latitude: z.string().exactOptional(),
                  longitude: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    avoidVignette: z.array(z.string()).exactOptional(),
  })
  .meta({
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
  })

export type CalculateReachableRangePostDataParametersSchema = z.infer<
  typeof CalculateReachableRangePostDataParametersSchema
>

export const CalculateRoutePostDataParametersSchema = z
  .object({
    allowVignette: z.array(z.string()).exactOptional(),
    avoidAreas: z
      .object({
        rectangles: z
          .array(
            z.object({
              northEastCorner: z
                .object({
                  latitude: z.string().exactOptional(),
                  longitude: z.string().exactOptional(),
                })
                .exactOptional(),
              southWestCorner: z
                .object({
                  latitude: z.string().exactOptional(),
                  longitude: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    avoidVignette: z.array(z.string()).exactOptional(),
    supportingPoints: z
      .array(
        z.object({ latitude: z.string().exactOptional(), longitude: z.string().exactOptional() }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type CalculateRoutePostDataParametersSchema = z.infer<
  typeof CalculateRoutePostDataParametersSchema
>

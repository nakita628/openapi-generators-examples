import * as v from 'valibot'

export const AnomalySchema = v.partial(
  v.object({
    eta: v.pipe(
      v.partial(v.object({ units: v.string(), value: v.number() })),
      v.description('Eta (arcsec) - easterly component of deflection of vertical.'),
    ),
    gravity_anomaly: v.pipe(
      v.partial(v.object({ units: v.string(), value: v.number() })),
      v.description('Gravity anomaly (mGal)\n'),
    ),
    xi: v.pipe(
      v.partial(v.object({ units: v.string(), value: v.number() })),
      v.description('Xi (arcsec) - northerly component of deflection of vertical.\n'),
    ),
  }),
)

export type AnomalySchema = v.InferOutput<typeof AnomalySchema>

export const HeightSchema = v.partial(
  v.object({
    height: v.pipe(
      v.partial(v.object({ units: v.string(), value: v.number() })),
      v.description('Geoid height (m)\n'),
    ),
  }),
)

export type HeightSchema = v.InferOutput<typeof HeightSchema>

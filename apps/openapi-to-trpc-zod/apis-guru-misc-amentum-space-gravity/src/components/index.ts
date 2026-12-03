import * as z from 'zod'

export const AnomalySchema = z.object({
  eta: z
    .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
    .meta({ description: 'Eta (arcsec) - easterly component of deflection of vertical.' })
    .exactOptional(),
  gravity_anomaly: z
    .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
    .meta({ description: 'Gravity anomaly (mGal)\n' })
    .exactOptional(),
  xi: z
    .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
    .meta({ description: 'Xi (arcsec) - northerly component of deflection of vertical.\n' })
    .exactOptional(),
})

export type AnomalySchema = z.infer<typeof AnomalySchema>

export const HeightSchema = z.object({
  height: z
    .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
    .meta({ description: 'Geoid height (m)\n' })
    .exactOptional(),
})

export type HeightSchema = z.infer<typeof HeightSchema>

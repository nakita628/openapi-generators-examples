import { type } from 'arktype'

export const AnomalySchema = type({
  'eta?': type({ 'units?': 'string', 'value?': 'number' }).describe(
    'Eta (arcsec) - easterly component of deflection of vertical.',
  ),
  'gravity_anomaly?': type({ 'units?': 'string', 'value?': 'number' }).describe(
    'Gravity anomaly (mGal)\n',
  ),
  'xi?': type({ 'units?': 'string', 'value?': 'number' }).describe(
    'Xi (arcsec) - northerly component of deflection of vertical.\n',
  ),
})

export type AnomalySchema = typeof AnomalySchema.infer

export const HeightSchema = type({
  'height?': type({ 'units?': 'string', 'value?': 'number' }).describe('Geoid height (m)\n'),
})

export type HeightSchema = typeof HeightSchema.infer

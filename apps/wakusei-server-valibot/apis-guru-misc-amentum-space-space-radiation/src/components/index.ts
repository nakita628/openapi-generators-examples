import * as v from 'valibot'

export const FluxSchema = v.partial(
  v.object({
    energies: v.pipe(
      v.partial(v.object({ data: v.array(v.number()), units: v.string() })),
      v.description(
        'Particle energies at which omnidirectional flux values are calculated, and their units.\n',
      ),
    ),
    flux: v.pipe(
      v.partial(v.object({ data: v.array(v.number()), units: v.string() })),
      v.description('Corresponding omnidirectional flux values, and their units.\n'),
    ),
  }),
)

export type FluxSchema = v.InferOutput<typeof FluxSchema>

export const FluxAtEnergySchema = v.partial(
  v.object({
    flux: v.pipe(
      v.partial(v.object({ units: v.string(), value: v.number() })),
      v.description('Particle flux value and units.\n'),
    ),
  }),
)

export type FluxAtEnergySchema = v.InferOutput<typeof FluxAtEnergySchema>

import * as z from 'zod'

export const FluxSchema = z.object({
  energies: z
    .object({ data: z.array(z.number()).exactOptional(), units: z.string().exactOptional() })
    .meta({
      description:
        'Particle energies at which omnidirectional flux values are calculated, and their units.\n',
    })
    .exactOptional(),
  flux: z
    .object({ data: z.array(z.number()).exactOptional(), units: z.string().exactOptional() })
    .meta({ description: 'Corresponding omnidirectional flux values, and their units.\n' })
    .exactOptional(),
})

export type FluxSchema = z.infer<typeof FluxSchema>

export const FluxAtEnergySchema = z.object({
  flux: z
    .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
    .meta({ description: 'Particle flux value and units.\n' })
    .exactOptional(),
})

export type FluxAtEnergySchema = z.infer<typeof FluxAtEnergySchema>

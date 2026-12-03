import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GcsImportSchema, S3ImportSchema } from '../components'

const t = initTRPC.create()

export const improperDiscriminatorPlacementRouter = t.router({
  patchImproperDiscriminatorPlacement: t.procedure
    .input(
      z.object({
        connector_type: z.enum(['s3Import', 'gcsImport']).exactOptional(),
        connector_properties: z
          .xor([
            z.intersection(GcsImportSchema, z.object({ connector_type: z.literal('gcsImport') })),
            z.intersection(S3ImportSchema, z.object({ connector_type: z.literal('s3Import') })),
          ])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

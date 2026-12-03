import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GcsImportSchema, S3ImportSchema } from '../components'

const t = initTRPC.create()

export const improperDiscriminatorPlacementRouter = t.router({
  patchImproperDiscriminatorPlacement: t.procedure
    .input(
      v.partial(
        v.object({
          connector_type: v.picklist(['s3Import', 'gcsImport']),
          connector_properties: v.union([
            v.intersect([GcsImportSchema, v.object({ connector_type: v.literal('gcsImport') })]),
            v.intersect([S3ImportSchema, v.object({ connector_type: v.literal('s3Import') })]),
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

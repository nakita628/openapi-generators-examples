import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateRelationshipBodySchema,
  RelationshipPatchSchema,
  RelationshipSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  putAdminRelationTuples: t.procedure
    .input(CreateRelationshipBodySchema)
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRelationTuples: t.procedure
    .input(
      z.object({
        namespace: z.string().exactOptional(),
        object: z.string().exactOptional(),
        relation: z.string().exactOptional(),
        subject_id: z.string().exactOptional(),
        'subject_set.namespace': z.string().exactOptional(),
        'subject_set.object': z.string().exactOptional(),
        'subject_set.relation': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminRelationTuples: t.procedure.input(z.array(RelationshipPatchSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

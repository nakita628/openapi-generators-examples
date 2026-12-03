import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          namespace: v.string(),
          object: v.string(),
          relation: v.string(),
          subject_id: v.string(),
          'subject_set.namespace': v.string(),
          'subject_set.object': v.string(),
          'subject_set.relation': v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminRelationTuples: t.procedure.input(v.array(RelationshipPatchSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

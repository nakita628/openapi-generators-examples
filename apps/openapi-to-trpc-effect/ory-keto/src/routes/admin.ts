import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateRelationshipBodySchema,
  RelationshipPatchSchema,
  RelationshipSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  putAdminRelationTuples: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRelationshipBodySchema))
    .output(Schema.toStandardSchemaV1(RelationshipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRelationTuples: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.optionalKey(Schema.String),
          object: Schema.optionalKey(Schema.String),
          relation: Schema.optionalKey(Schema.String),
          subject_id: Schema.optionalKey(Schema.String),
          'subject_set.namespace': Schema.optionalKey(Schema.String),
          'subject_set.object': Schema.optionalKey(Schema.String),
          'subject_set.relation': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminRelationTuples: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(RelationshipPatchSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

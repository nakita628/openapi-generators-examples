import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListSkillsStoreCategoriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListSkillsStoreCategoriesRouter = t.router({
  postXAmzTargetAlexaForBusinessListSkillsStoreCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSkillsStoreCategoriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

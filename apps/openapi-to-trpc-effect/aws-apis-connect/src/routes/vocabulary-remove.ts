import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteVocabularyResponseSchema } from '../components'

const t = initTRPC.create()

export const vocabularyRemoveRouter = t.router({
  postVocabularyRemoveInstanceIdVocabularyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          VocabularyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 500, {
              expected: 'a string of at most 500 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteVocabularyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

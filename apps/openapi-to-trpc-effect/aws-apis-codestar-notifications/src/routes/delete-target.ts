import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTargetResultSchema } from '../components'

const t = initTRPC.create()

export const deleteTargetRouter = t.router({
  postDeleteTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TargetAddress: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 320, {
              expected: 'a string of at most 320 characters',
            }),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
          }),
          ForceUnsubscribeAll: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteTargetResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

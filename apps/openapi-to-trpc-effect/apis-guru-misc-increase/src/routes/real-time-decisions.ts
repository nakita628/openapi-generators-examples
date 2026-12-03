import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RealTimeDecisionSchema } from '../components'

const t = initTRPC.create()

export const realTimeDecisionsRouter = t.router({
  getRealTimeDecisionsRealTimeDecisionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          real_time_decision_id: Schema.String.annotate({
            description: 'The identifier of the Real-Time Decision.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RealTimeDecisionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealTimeDecisionsRealTimeDecisionIdAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          real_time_decision_id: Schema.String.annotate({
            description: 'The identifier of the Real-Time Decision.',
          }),
          card_authorization: Schema.optionalKey(
            Schema.Struct({
              decision: Schema.Literals(['approve', 'decline']).annotate({
                description: 'Whether the card authorization should be approved or declined.',
              }),
            }).annotate({
              description:
                'If the Real-Time Decision relates to a card authorization attempt, this object contains your response to the authorization.',
            }),
          ),
          digital_wallet_authentication: Schema.optionalKey(
            Schema.Struct({
              result: Schema.Literals(['success', 'failure']).annotate({
                description: 'Whether your application was able to deliver the one-time passcode.',
              }),
            }).annotate({
              description:
                'If the Real-Time Decision relates to a digital wallet authentication attempt, this object contains your response to the authentication.',
            }),
          ),
          digital_wallet_token: Schema.optionalKey(
            Schema.Struct({
              approval: Schema.optionalKey(
                Schema.Struct({
                  card_profile_id: Schema.String.annotate({
                    description:
                      'The identifier of the Card Profile to assign to the Digital Wallet token.',
                  }),
                  email: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 200, {
                        expected: 'a string of at most 200 characters',
                      }),
                    ).annotate({
                      description:
                        'An email address that can be used to verify the cardholder via one-time passcode.',
                    }),
                  ),
                  phone: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 200, {
                        expected: 'a string of at most 200 characters',
                      }),
                    ).annotate({
                      description:
                        'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
                    }),
                  ),
                }).annotate({
                  description:
                    'If your application approves the provisioning attempt, this contains metadata about the digital wallet token that will be generated.',
                }),
              ),
              decline: Schema.optionalKey(
                Schema.Struct({
                  reason: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 200, {
                        expected: 'a string of at most 200 characters',
                      }),
                    ).annotate({
                      description:
                        'Why the tokenization attempt was declined. This is for logging purposes only and is not displayed to the end-user.',
                    }),
                  ),
                }).annotate({
                  description:
                    'If your application declines the provisioning attempt, this contains details about the decline.',
                }),
              ),
            }).annotate({
              description:
                'If the Real-Time Decision relates to a digital wallet token provisioning attempt, this object contains your response to the attempt.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RealTimeDecisionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

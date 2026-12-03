import { os } from '@orpc/server'
import * as z from 'zod'
import { RealTimeDecisionSchema } from '../components'

export const getRealTimeDecisionsRealTimeDecisionId = os
  .route({
    method: 'GET',
    path: '/real_time_decisions/{real_time_decision_id}',
    summary: 'Retrieve a Real-Time Decision',
    successDescription: 'Real-Time Decision',
  })
  .input(
    z.object({
      real_time_decision_id: z
        .string()
        .meta({ description: 'The identifier of the Real-Time Decision.' }),
    }),
  )
  .output(RealTimeDecisionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealTimeDecisionsRealTimeDecisionIdAction = os
  .route({
    method: 'POST',
    path: '/real_time_decisions/{real_time_decision_id}/action',
    summary: 'Action a Real-Time Decision',
    successDescription: 'Real-Time Decision',
  })
  .input(
    z.object({
      real_time_decision_id: z
        .string()
        .meta({ description: 'The identifier of the Real-Time Decision.' }),
      card_authorization: z
        .object({
          decision: z
            .enum(['approve', 'decline'])
            .meta({
              description: 'Whether the card authorization should be approved or declined.',
            }),
        })
        .meta({
          description:
            'If the Real-Time Decision relates to a card authorization attempt, this object contains your response to the authorization.',
        })
        .exactOptional(),
      digital_wallet_authentication: z
        .object({
          result: z
            .enum(['success', 'failure'])
            .meta({
              description: 'Whether your application was able to deliver the one-time passcode.',
            }),
        })
        .meta({
          description:
            'If the Real-Time Decision relates to a digital wallet authentication attempt, this object contains your response to the authentication.',
        })
        .exactOptional(),
      digital_wallet_token: z
        .object({
          approval: z
            .object({
              card_profile_id: z
                .string()
                .meta({
                  description:
                    'The identifier of the Card Profile to assign to the Digital Wallet token.',
                }),
              email: z
                .string()
                .min(1)
                .max(200)
                .meta({
                  description:
                    'An email address that can be used to verify the cardholder via one-time passcode.',
                })
                .exactOptional(),
              phone: z
                .string()
                .min(1)
                .max(200)
                .meta({
                  description:
                    'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'If your application approves the provisioning attempt, this contains metadata about the digital wallet token that will be generated.',
            })
            .exactOptional(),
          decline: z
            .object({
              reason: z
                .string()
                .min(1)
                .max(200)
                .meta({
                  description:
                    'Why the tokenization attempt was declined. This is for logging purposes only and is not displayed to the end-user.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'If your application declines the provisioning attempt, this contains details about the decline.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'If the Real-Time Decision relates to a digital wallet token provisioning attempt, this object contains your response to the attempt.',
        })
        .exactOptional(),
    }),
  )
  .output(RealTimeDecisionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

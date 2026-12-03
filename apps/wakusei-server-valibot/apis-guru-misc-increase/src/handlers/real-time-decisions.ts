import { os } from '@orpc/server'
import * as v from 'valibot'
import { RealTimeDecisionSchema } from '../components'

export const getRealTimeDecisionsRealTimeDecisionId = os
  .route({
    method: 'GET',
    path: '/real_time_decisions/{real_time_decision_id}',
    summary: 'Retrieve a Real-Time Decision',
    successDescription: 'Real-Time Decision',
  })
  .input(
    v.object({
      real_time_decision_id: v.pipe(
        v.string(),
        v.description('The identifier of the Real-Time Decision.'),
      ),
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
    v.object({
      real_time_decision_id: v.pipe(
        v.string(),
        v.description('The identifier of the Real-Time Decision.'),
      ),
      card_authorization: v.optional(
        v.pipe(
          v.object({
            decision: v.pipe(
              v.picklist(['approve', 'decline']),
              v.description('Whether the card authorization should be approved or declined.'),
            ),
          }),
          v.description(
            'If the Real-Time Decision relates to a card authorization attempt, this object contains your response to the authorization.',
          ),
        ),
      ),
      digital_wallet_authentication: v.optional(
        v.pipe(
          v.object({
            result: v.pipe(
              v.picklist(['success', 'failure']),
              v.description('Whether your application was able to deliver the one-time passcode.'),
            ),
          }),
          v.description(
            'If the Real-Time Decision relates to a digital wallet authentication attempt, this object contains your response to the authentication.',
          ),
        ),
      ),
      digital_wallet_token: v.optional(
        v.pipe(
          v.partial(
            v.object({
              approval: v.pipe(
                v.object({
                  card_profile_id: v.pipe(
                    v.string(),
                    v.description(
                      'The identifier of the Card Profile to assign to the Digital Wallet token.',
                    ),
                  ),
                  email: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                      v.description(
                        'An email address that can be used to verify the cardholder via one-time passcode.',
                      ),
                    ),
                  ),
                  phone: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                      v.description(
                        'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
                      ),
                    ),
                  ),
                }),
                v.description(
                  'If your application approves the provisioning attempt, this contains metadata about the digital wallet token that will be generated.',
                ),
              ),
              decline: v.pipe(
                v.partial(
                  v.object({
                    reason: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                      v.description(
                        'Why the tokenization attempt was declined. This is for logging purposes only and is not displayed to the end-user.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'If your application declines the provisioning attempt, this contains details about the decline.',
                ),
              ),
            }),
          ),
          v.description(
            'If the Real-Time Decision relates to a digital wallet token provisioning attempt, this object contains your response to the attempt.',
          ),
        ),
      ),
    }),
  )
  .output(RealTimeDecisionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

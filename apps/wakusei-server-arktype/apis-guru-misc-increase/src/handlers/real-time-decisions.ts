import { os } from '@orpc/server'
import { type } from 'arktype'
import { RealTimeDecisionSchema } from '../components'

export const getRealTimeDecisionsRealTimeDecisionId = os
  .route({
    method: 'GET',
    path: '/real_time_decisions/{real_time_decision_id}',
    summary: 'Retrieve a Real-Time Decision',
    successDescription: 'Real-Time Decision',
  })
  .input(
    type({
      real_time_decision_id: type('string').describe('The identifier of the Real-Time Decision.'),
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
    type({
      real_time_decision_id: type('string').describe('The identifier of the Real-Time Decision.'),
      'card_authorization?': type({
        decision: type("'approve' | 'decline'").describe(
          'Whether the card authorization should be approved or declined.',
        ),
      }).describe(
        'If the Real-Time Decision relates to a card authorization attempt, this object contains your response to the authorization.',
      ),
      'digital_wallet_authentication?': type({
        result: type("'success' | 'failure'").describe(
          'Whether your application was able to deliver the one-time passcode.',
        ),
      }).describe(
        'If the Real-Time Decision relates to a digital wallet authentication attempt, this object contains your response to the authentication.',
      ),
      'digital_wallet_token?': type({
        'approval?': type({
          card_profile_id: type('string').describe(
            'The identifier of the Card Profile to assign to the Digital Wallet token.',
          ),
          'email?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe(
              'An email address that can be used to verify the cardholder via one-time passcode.',
            ),
          'phone?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe(
              'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
            ),
        }).describe(
          'If your application approves the provisioning attempt, this contains metadata about the digital wallet token that will be generated.',
        ),
        'decline?': type({
          'reason?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe(
              'Why the tokenization attempt was declined. This is for logging purposes only and is not displayed to the end-user.',
            ),
        }).describe(
          'If your application declines the provisioning attempt, this contains details about the decline.',
        ),
      }).describe(
        'If the Real-Time Decision relates to a digital wallet token provisioning attempt, this object contains your response to the attempt.',
      ),
    }),
  )
  .output(RealTimeDecisionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

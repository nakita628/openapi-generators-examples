import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  VerifiedSenderRequestSchemaSchema,
  VerifiedSenderResponseSchemaSchema,
} from '../components'

export const getVerifiedSenders = os
  .route({
    method: 'GET',
    path: '/verified_senders',
    tags: ['Sender Verification'],
    summary: 'Get All Verified Senders',
    description:
      '**This endpoint allows you to retrieve all the Sender Identities associated with an account.**\n\nThis endpoint will return both verified and unverified senders.\n\nYou can limit the number of results returned using the `limit`, `lastSeenID`, and `id` query string parameters.\n\n* `limit` allows you to specify an exact number of Sender Identities to return.\n* `lastSeenID` will return senders with an ID number occuring after the passed in ID. In other words, the `lastSeenID` provides a starting point from which SendGrid will iterate to find Sender Identities associated with your account.\n* `id` will return information about only the Sender Identity passed in the request.',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'lastSeenID?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'results?': type(VerifiedSenderResponseSchemaSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVerifiedSenders = os
  .route({
    method: 'POST',
    path: '/verified_senders',
    tags: ['Sender Verification'],
    summary: 'Create Verified Sender Request',
    description:
      '**This endpoint allows you to create a new Sender Identify**.\n\nUpon successful submission of a `POST` request to this endpoint, an identity will be created, and a verification email will be sent to the address assigned to the `from_email` field. You must complete the verification process using the sent email to fully verify the sender.\n\nIf you need to resend the verification email, you can do so with the Resend Verified Sender Request, `/resend/{id}`, endpoint.\n\nIf you need to authenticate a domain rather than a Single Sender, see the [Domain Authentication API](https://sendgrid.api-docs.io/v3.0/domain-authentication/authenticate-a-domain).',
    successStatus: 201,
  })
  .input(VerifiedSenderRequestSchemaSchema)
  .output(VerifiedSenderResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVerifiedSendersDomains = os
  .route({
    method: 'GET',
    path: '/verified_senders/domains',
    tags: ['Sender Verification'],
    summary: 'Domain Warn List',
    description:
      "**This endpoint returns a list of domains known to implement DMARC and categorizes them by failure type — hard failure or soft failure**.\n\nDomains listed as hard failures will not deliver mail when used as a [Sender Identity](https://sendgrid.com/docs/for-developers/sending-email/sender-identity/) due to the domain's DMARC policy settings.\n\nFor example, using a `yahoo.com` email address as a Sender Identity will likely result in the rejection of your mail. For more information about DMARC, see [Everything about DMARC](https://sendgrid.com/docs/ui/sending-email/dmarc/).",
  })
  .output(type({ results: type({ hard_failures: 'string[]', soft_failures: 'string[]' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVerifiedSendersResendId = os
  .route({
    method: 'POST',
    path: '/verified_senders/resend/{id}',
    tags: ['Sender Verification'],
    summary: 'Resend Verified Sender Request',
    description:
      '**This endpoint allows you to resend a verification email to a specified Sender Identity**.\n\nPassing the `id` assigned to a Sender Identity to this endpoint will resend a verification email to the `from_address` associated with the Sender Identity. This can be useful if someone loses their verification email or needs to have it resent for any other reason.\n\nYou can retrieve the IDs associated with Sender Identities by passing a "Get All Verified Senders" endpoint.',
    successStatus: 204,
  })
  .input(type({ id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVerifiedSendersStepsCompleted = os
  .route({
    method: 'GET',
    path: '/verified_senders/steps_completed',
    tags: ['Sender Verification'],
    summary: 'Completed Steps',
    description:
      '**This endpoint allows you to determine which of SendGrid’s verification processes have been completed for an account**.\n\nThis endpoint returns boolean values, `true` and `false`, for [Domain Authentication](https://sendgrid.com/docs/for-developers/sending-email/sender-identity/#domain-authentication), `domain_verified`, and [Single Sender Verification](https://sendgrid.com/docs/for-developers/sending-email/sender-identity/#single-sender-verification), `sender_verified`, for the account.\n\nAn account may have one, both, or neither verification steps completed. If you need to authenticate a domain rather than a Single Sender, see the "Authenticate a domain" endpoint.',
  })
  .output(
    type({ 'results?': type({ 'domain_verified?': 'boolean', 'sender_verified?': 'boolean' }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVerifiedSendersVerifyToken = os
  .route({
    method: 'GET',
    path: '/verified_senders/verify/{token}',
    tags: ['Sender Verification'],
    summary: 'Verify Sender Request',
    description:
      "**This endpoint allows you to verify a sender requests.**\n\nThe token is generated by SendGrid and included in a verification email delivered to the address that's pending verification.",
    successStatus: 204,
  })
  .input(type({ token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVerifiedSendersId = os
  .route({
    method: 'DELETE',
    path: '/verified_senders/{id}',
    tags: ['Sender Verification'],
    summary: 'Delete Verified Sender',
    description:
      '**This endpoint allows you to delete a Sender Identity**.\n\nPass the `id` assigned to a Sender Identity to this endpoint to delete the Sender Identity from your account.\n\nYou can retrieve the IDs associated with Sender Identities using the "Get All Verified Senders" endpoint.',
    successStatus: 204,
  })
  .input(type({ id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVerifiedSendersId = os
  .route({
    method: 'PATCH',
    path: '/verified_senders/{id}',
    tags: ['Sender Verification'],
    summary: 'Edit Verified Sender',
    description:
      '**This endpoint allows you to update an existing Sender Identity**.\n\nPass the `id` assigned to a Sender Identity to this endpoint as a path parameter. Include any fields you wish to update in the request body in JSON format.\n\nYou can retrieve the IDs associated with Sender Identities by passing a `GET` request to the Get All Verified Senders endpoint, `/verified_senders`.\n\n**Note:** Unlike a `PUT` request, `PATCH` allows you to update only the fields you wish to edit. Fields that are not passed as part of a request will remain unaltered.',
  })
  .input(
    type({
      id: type('string'),
      'address?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'address2?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'city?': type('string').narrow(
        (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
      ),
      'country?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      from_email: type('string.email').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      'from_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      nickname: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      reply_to: type('string.email').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      'reply_to_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      'state?': type('string').narrow(
        (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
      ),
      'zip?': type('string').narrow(
        (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
      ),
    }),
  )
  .output(VerifiedSenderResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

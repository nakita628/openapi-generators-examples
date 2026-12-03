import { os } from '@orpc/server'
import { type } from 'arktype'

export const postValidationsEmail = os
  .route({
    method: 'POST',
    path: '/validations/email',
    tags: ['Email Address Validation'],
    summary: 'Validate an email',
    description: '**This endpoint allows you to validate an email address.**',
  })
  .input(
    type({
      email: type('string').describe('The email address that you want to validate.'),
      'source?': type('string').describe(
        'A one-word classifier for where this validation originated.',
      ),
    }),
  )
  .output(
    type({
      result: type({
        checks: type({
          additional: type({
            has_known_bounces: type('boolean').describe(
              'WHether email sent to this address from your account has bounced.',
            ),
            has_suspected_bounces: type('boolean').describe(
              'Whether our model predicts that the email address might bounce.',
            ),
          }).describe('Additional checks on the email address.'),
          domain: type({
            has_mx_or_a_record: type('boolean').describe(
              'Whether the email has appropriate DNS records to deliver a message. ',
            ),
            has_valid_address_syntax: type('boolean').describe(
              'Whether the email address syntax is valid.',
            ),
            is_suspected_disposable_address: type('boolean').describe(
              'Whether the domain appears to be from a disposable email address service.',
            ),
          }).describe('Checks on the domain portion of the email address.'),
          local_part: type({
            is_suspected_role_address: type('boolean').describe(
              'Whether the local part of email appears to be a role or group (e.g., hr, admin)',
            ),
          }).describe('Checks on the local part of the email address.'),
        }).describe('Granular checks for email address validity.'),
        email: type('string.email').describe('The email being validated'),
        host: type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ).describe('The domain of the email address.'),
        ip_address: type('string').describe('The IP address associated with this email.'),
        local: type('string').describe('The local part of the email address.'),
        score: type('number').describe('A numeric representation of the email validity.'),
        'source?': type('string').describe('The source of the validation, as per the API request.'),
        'suggestion?': type('string').describe(
          'A suggested correction in the event of domain name typos (e.g., gmial.com)',
        ),
        verdict: type("'Valid' | 'Risky' | 'Invalid'").describe(
          'A generic classification of whether or not the email address is valid.',
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

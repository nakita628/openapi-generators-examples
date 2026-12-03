import { os } from '@orpc/server'
import { type } from 'arktype'

export const getJsonEmailYOURAPIKEYHEREUSEREMAILHERE = os
  .route({
    method: 'GET',
    path: '/json/email/{YOUR_API_KEY_HERE}/{USER_EMAIL_HERE}',
    tags: ['email_validation'],
    summary: 'Email Validation',
    description: 'Email Validation',
    successDescription: 'Successful response',
  })
  .input(type({ YOUR_API_KEY_HERE: type('string'), USER_EMAIL_HERE: type('string') }))
  .output(
    type({
      'associated_names?': type({ 'names?': 'string[]', 'status?': 'string' }),
      'associated_phone_numbers?': type({ 'phone_numbers?': 'string[]', 'status?': 'string' }),
      'catch_all?': 'boolean',
      'common?': 'boolean',
      'deliverability?': 'string',
      'disposable?': 'boolean',
      'dns_valid?': 'boolean',
      'domain_age?': type({ 'human?': 'string', 'iso?': 'string', 'timestamp?': 'number' }),
      'domain_velocity?': 'string',
      'first_name?': 'string',
      'first_seen?': type({ 'human?': 'string', 'iso?': 'string', 'timestamp?': 'number' }),
      'fraud_score?': 'number',
      'frequent_complainer?': 'boolean',
      'generic?': 'boolean',
      'honeypot?': 'boolean',
      'leaked?': 'boolean',
      'message?': 'string',
      'overall_score?': 'number',
      'recent_abuse?': 'boolean',
      'request_id?': 'string',
      'sanitized_email?': 'string',
      'smtp_score?': 'number',
      'spam_trap_score?': 'string',
      'success?': 'boolean',
      'suggested_domain?': 'string',
      'suspect?': 'boolean',
      'timed_out?': 'boolean',
      'user_activity?': 'string',
      'valid?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJsonPhoneYOURAPIKEYHEREUSERPHONEHERE = os
  .route({
    method: 'GET',
    path: '/json/phone/{YOUR_API_KEY_HERE}/{USER_PHONE_HERE}',
    tags: ['phone_validation'],
    summary: 'Phone Validation',
    description: 'Phone Validation',
    successDescription: 'Successful response',
  })
  .input(
    type({
      YOUR_API_KEY_HERE: type('string'),
      USER_PHONE_HERE: type('string'),
      'country?': type('string'),
    }),
  )
  .output(
    type({
      'VOIP?': 'boolean',
      'active?': 'boolean',
      'active_status?': 'string',
      'associated_email_addresses?': type({ 'emails?': 'string[]', 'status?': 'string' }),
      'carrier?': 'string',
      'city?': 'string',
      'country?': 'string',
      'dialing_code?': 'number',
      'do_not_call?': 'boolean',
      'formatted?': 'string',
      'fraud_score?': 'number',
      'leaked?': 'boolean',
      'line_type?': 'string',
      'local_format?': 'string',
      'mcc?': 'string',
      'message?': 'string',
      'mnc?': 'string',
      'name?': 'string',
      'prepaid?': 'string',
      'recent_abuse?': 'boolean',
      'region?': 'string',
      'request_id?': 'string',
      'risky?': 'boolean',
      'sms_domain?': 'string',
      'sms_email?': 'string',
      'spammer?': 'boolean',
      'success?': 'boolean',
      'timezone?': 'string',
      'user_activity?': 'string',
      'valid?': 'boolean',
      'zip_code?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJsonUrlYOURAPIKEYHEREURLHERE = os
  .route({
    method: 'GET',
    path: '/json/url/{YOUR_API_KEY_HERE}/{URL_HERE}',
    tags: ['malicious_url_scanner'],
    summary: 'Malicious URL Scanner',
    description: 'Malicious URL Scanner',
    successDescription: 'Successful response',
  })
  .input(type({ YOUR_API_KEY_HERE: type('string'), URL_HERE: type('string') }))
  .output(
    type({
      'adult?': 'boolean',
      'category?': 'string',
      'content_type?': 'string',
      'dns_valid?': 'boolean',
      'domain?': 'string',
      'domain_age?': type({ 'human?': 'string', 'iso?': 'string', 'timestamp?': 'number' }),
      'domain_rank?': 'number',
      'ip_address?': 'string',
      'malware?': 'boolean',
      'message?': 'string',
      'page_size?': 'number',
      'parking?': 'boolean',
      'phishing?': 'boolean',
      'request_id?': 'string',
      'risk_score?': 'number',
      'server?': 'string',
      'spamming?': 'boolean',
      'status_code?': 'number',
      'success?': 'boolean',
      'suspicious?': 'boolean',
      'unsafe?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

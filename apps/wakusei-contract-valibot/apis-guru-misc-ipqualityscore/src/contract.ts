import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getJsonEmailYOURAPIKEYHEREUSEREMAILHERE: oc
    .route({
      method: 'GET',
      path: '/json/email/{YOUR_API_KEY_HERE}/{USER_EMAIL_HERE}',
      tags: ['email_validation'],
      summary: 'Email Validation',
      description: 'Email Validation',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        YOUR_API_KEY_HERE: v.pipe(v.string(), v.metadata({ examples: ['asd24#sdfs322#'] })),
        USER_EMAIL_HERE: v.pipe(v.string(), v.metadata({ examples: ['example@example.com'] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          associated_names: v.partial(
            v.object({
              names: v.pipe(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['names'] }))),
                v.metadata({ examples: [['names', 'names']] }),
              ),
              status: v.pipe(
                v.string(),
                v.metadata({ examples: ['Enterprise Plus or higher required.'] }),
              ),
            }),
          ),
          associated_phone_numbers: v.partial(
            v.object({
              phone_numbers: v.pipe(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['phone_numbers'] }))),
                v.metadata({ examples: [['phone_numbers', 'phone_numbers']] }),
              ),
              status: v.pipe(
                v.string(),
                v.metadata({ examples: ['Enterprise Plus or higher required.'] }),
              ),
            }),
          ),
          catch_all: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          common: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          deliverability: v.pipe(v.string(), v.metadata({ examples: ['high.'] })),
          disposable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          dns_valid: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          domain_age: v.partial(
            v.object({
              human: v.pipe(v.string(), v.metadata({ examples: ['9 years ago'] })),
              iso: v.pipe(v.string(), v.metadata({ examples: ['2013-09-10T14:18:53-04:00'] })),
              timestamp: v.pipe(v.number(), v.metadata({ examples: [1378837133] })),
            }),
          ),
          domain_velocity: v.pipe(v.string(), v.metadata({ examples: ['none'] })),
          first_name: v.pipe(v.string(), v.metadata({ examples: ['Success.'] })),
          first_seen: v.partial(
            v.object({
              human: v.pipe(v.string(), v.metadata({ examples: ['9 years ago'] })),
              iso: v.pipe(v.string(), v.metadata({ examples: ['2013-09-10T14:18:53-04:00'] })),
              timestamp: v.pipe(v.number(), v.metadata({ examples: [1378837133] })),
            }),
          ),
          fraud_score: v.pipe(v.number(), v.metadata({ examples: [1] })),
          frequent_complainer: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          generic: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          honeypot: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          leaked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Success.'] })),
          overall_score: v.pipe(v.number(), v.metadata({ examples: [2] })),
          recent_abuse: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          request_id: v.pipe(v.string(), v.metadata({ examples: ['8cib1Ircsadw3gB'] })),
          sanitized_email: v.pipe(v.string(), v.metadata({ examples: ['example@example.com'] })),
          smtp_score: v.pipe(v.number(), v.metadata({ examples: [5] })),
          spam_trap_score: v.pipe(v.string(), v.metadata({ examples: ['none.'] })),
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          suggested_domain: v.pipe(v.string(), v.metadata({ examples: ['N/A'] })),
          suspect: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          timed_out: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          user_activity: v.pipe(v.string(), v.metadata({ examples: ['Enterprise L4+ required.'] })),
          valid: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        }),
      ),
    ),
  getJsonPhoneYOURAPIKEYHEREUSERPHONEHERE: oc
    .route({
      method: 'GET',
      path: '/json/phone/{YOUR_API_KEY_HERE}/{USER_PHONE_HERE}',
      tags: ['phone_validation'],
      summary: 'Phone Validation',
      description: 'Phone Validation',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        YOUR_API_KEY_HERE: v.pipe(v.string(), v.metadata({ examples: ['asd24#sdfs322#'] })),
        USER_PHONE_HERE: v.pipe(v.string(), v.metadata({ examples: ['18007132618'] })),
        country: v.optional(v.pipe(v.string(), v.metadata({ examples: ['UK'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          VOIP: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          active: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          active_status: v.pipe(v.string(), v.metadata({ examples: ['N/A'] })),
          associated_email_addresses: v.partial(
            v.object({
              emails: v.pipe(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['names'] }))),
                v.metadata({ examples: [['names', 'names']] }),
              ),
              status: v.pipe(v.string(), v.metadata({ examples: ['No associated emails found.'] })),
            }),
          ),
          carrier: v.pipe(v.string(), v.metadata({ examples: ['ONVOY, LLC'] })),
          city: v.pipe(v.string(), v.metadata({ examples: ['SEATTLE'] })),
          country: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
          dialing_code: v.pipe(v.number(), v.metadata({ examples: [1] })),
          do_not_call: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          formatted: v.pipe(v.string(), v.metadata({ examples: ['+3234232342'] })),
          fraud_score: v.pipe(v.number(), v.metadata({ examples: [100] })),
          leaked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          line_type: v.pipe(v.string(), v.metadata({ examples: ['VOIP'] })),
          local_format: v.pipe(v.string(), v.metadata({ examples: ['(206) 456-3059'] })),
          mcc: v.pipe(v.string(), v.metadata({ examples: ['N/A'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Success.'] })),
          mnc: v.pipe(v.string(), v.metadata({ examples: ['N/A'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['N/A'] })),
          prepaid: v.pipe(v.string(), v.metadata({ examples: ['tempor ea proident quis'] })),
          recent_abuse: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          region: v.pipe(v.string(), v.metadata({ examples: ['WA'] })),
          request_id: v.pipe(v.string(), v.metadata({ examples: ['8ctDi1gwuP'] })),
          risky: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          sms_domain: v.pipe(v.string(), v.metadata({ examples: ['N/A'] })),
          sms_email: v.pipe(v.string(), v.metadata({ examples: ['N/A'] })),
          spammer: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          timezone: v.pipe(v.string(), v.metadata({ examples: ['America/Los_Angeles'] })),
          user_activity: v.pipe(v.string(), v.metadata({ examples: ['Enterprise L4+ required.'] })),
          valid: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          zip_code: v.pipe(v.string(), v.metadata({ examples: ['98104'] })),
        }),
      ),
    ),
  getJsonUrlYOURAPIKEYHEREURLHERE: oc
    .route({
      method: 'GET',
      path: '/json/url/{YOUR_API_KEY_HERE}/{URL_HERE}',
      tags: ['malicious_url_scanner'],
      summary: 'Malicious URL Scanner',
      description: 'Malicious URL Scanner',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        YOUR_API_KEY_HERE: v.pipe(v.string(), v.metadata({ examples: ['asd24#sdfs322#'] })),
        URL_HERE: v.pipe(v.string(), v.metadata({ examples: ['https%3A%2F%2Fgoogle.com'] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          adult: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          category: v.pipe(v.string(), v.metadata({ examples: ['Search Engine'] })),
          content_type: v.pipe(v.string(), v.metadata({ examples: ['text/html; charset=UTF-8'] })),
          dns_valid: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          domain: v.pipe(v.string(), v.metadata({ examples: ['google.com'] })),
          domain_age: v.partial(
            v.object({
              human: v.pipe(v.string(), v.metadata({ examples: ['3 months ago'] })),
              iso: v.pipe(v.string(), v.metadata({ examples: ['2019-09-09T16:40:34-04:00'] })),
              timestamp: v.pipe(v.number(), v.metadata({ examples: [1568061634] })),
            }),
          ),
          domain_rank: v.pipe(v.number(), v.metadata({ examples: [1] })),
          ip_address: v.pipe(v.string(), v.metadata({ examples: ['172.217.7.206'] })),
          malware: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Success.'] })),
          page_size: v.pipe(v.number(), v.metadata({ examples: [68553] })),
          parking: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          phishing: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          request_id: v.pipe(v.string(), v.metadata({ examples: ['4ZGSfWu9RDf3oH'] })),
          risk_score: v.pipe(v.number(), v.metadata({ examples: [0] })),
          server: v.pipe(v.string(), v.metadata({ examples: ['nginx'] })),
          spamming: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          status_code: v.pipe(v.number(), v.metadata({ examples: [200] })),
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          suspicious: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          unsafe: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        }),
      ),
    ),
}

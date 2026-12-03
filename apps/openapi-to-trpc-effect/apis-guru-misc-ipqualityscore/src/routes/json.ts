import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const jsonRouter = t.router({
  getJsonEmailYOURAPIKEYHEREUSEREMAILHERE: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          YOUR_API_KEY_HERE: Schema.String.annotate({ jsonSchemaExamples: ['asd24#sdfs322#'] }),
          USER_EMAIL_HERE: Schema.String.annotate({ jsonSchemaExamples: ['example@example.com'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          associated_names: Schema.optionalKey(
            Schema.Struct({
              names: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['names'] })).annotate({
                  jsonSchemaExamples: [['names', 'names']],
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Enterprise Plus or higher required.'],
                }),
              ),
            }),
          ),
          associated_phone_numbers: Schema.optionalKey(
            Schema.Struct({
              phone_numbers: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ jsonSchemaExamples: ['phone_numbers'] }),
                ).annotate({ jsonSchemaExamples: [['phone_numbers', 'phone_numbers']] }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Enterprise Plus or higher required.'],
                }),
              ),
            }),
          ),
          catch_all: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          common: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          deliverability: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['high.'] }),
          ),
          disposable: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          dns_valid: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          domain_age: Schema.optionalKey(
            Schema.Struct({
              human: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['9 years ago'] }),
              ),
              iso: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2013-09-10T14:18:53-04:00'] }),
              ),
              timestamp: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [1378837133] }),
              ),
            }),
          ),
          domain_velocity: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['none'] }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Success.'] }),
          ),
          first_seen: Schema.optionalKey(
            Schema.Struct({
              human: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['9 years ago'] }),
              ),
              iso: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2013-09-10T14:18:53-04:00'] }),
              ),
              timestamp: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [1378837133] }),
              ),
            }),
          ),
          fraud_score: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          frequent_complainer: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          generic: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          honeypot: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          leaked: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Success.'] })),
          overall_score: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
          recent_abuse: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          request_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['8cib1Ircsadw3gB'] }),
          ),
          sanitized_email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['example@example.com'] }),
          ),
          smtp_score: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [5] })),
          spam_trap_score: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['none.'] }),
          ),
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          suggested_domain: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['N/A'] }),
          ),
          suspect: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          timed_out: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          user_activity: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Enterprise L4+ required.'] }),
          ),
          valid: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJsonPhoneYOURAPIKEYHEREUSERPHONEHERE: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          YOUR_API_KEY_HERE: Schema.String.annotate({ jsonSchemaExamples: ['asd24#sdfs322#'] }),
          USER_PHONE_HERE: Schema.String.annotate({ jsonSchemaExamples: ['18007132618'] }),
          country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['UK'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VOIP: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          active: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          active_status: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['N/A'] }),
          ),
          associated_email_addresses: Schema.optionalKey(
            Schema.Struct({
              emails: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['names'] })).annotate({
                  jsonSchemaExamples: [['names', 'names']],
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['No associated emails found.'] }),
              ),
            }),
          ),
          carrier: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ONVOY, LLC'] }),
          ),
          city: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SEATTLE'] })),
          country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
          dialing_code: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          do_not_call: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          formatted: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['+3234232342'] }),
          ),
          fraud_score: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
          leaked: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          line_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['VOIP'] })),
          local_format: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['(206) 456-3059'] }),
          ),
          mcc: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['N/A'] })),
          message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Success.'] })),
          mnc: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['N/A'] })),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['N/A'] })),
          prepaid: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['tempor ea proident quis'] }),
          ),
          recent_abuse: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          region: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['WA'] })),
          request_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['8ctDi1gwuP'] }),
          ),
          risky: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          sms_domain: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['N/A'] })),
          sms_email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['N/A'] })),
          spammer: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          timezone: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['America/Los_Angeles'] }),
          ),
          user_activity: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Enterprise L4+ required.'] }),
          ),
          valid: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          zip_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['98104'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJsonUrlYOURAPIKEYHEREURLHERE: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          YOUR_API_KEY_HERE: Schema.String.annotate({ jsonSchemaExamples: ['asd24#sdfs322#'] }),
          URL_HERE: Schema.String.annotate({ jsonSchemaExamples: ['https%3A%2F%2Fgoogle.com'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adult: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          category: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Search Engine'] }),
          ),
          content_type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['text/html; charset=UTF-8'] }),
          ),
          dns_valid: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          domain: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['google.com'] }),
          ),
          domain_age: Schema.optionalKey(
            Schema.Struct({
              human: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['3 months ago'] }),
              ),
              iso: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-09-09T16:40:34-04:00'] }),
              ),
              timestamp: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [1568061634] }),
              ),
            }),
          ),
          domain_rank: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          ip_address: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['172.217.7.206'] }),
          ),
          malware: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Success.'] })),
          page_size: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [68553] })),
          parking: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          phishing: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          request_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['4ZGSfWu9RDf3oH'] }),
          ),
          risk_score: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          server: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['nginx'] })),
          spamming: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          status_code: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          suspicious: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          unsafe: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

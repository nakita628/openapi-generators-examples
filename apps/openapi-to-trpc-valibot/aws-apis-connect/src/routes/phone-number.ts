import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ClaimPhoneNumberResponseSchema,
  DescribePhoneNumberResponseSchema,
  ListPhoneNumbersV2ResponseSchema,
  PhoneNumberCountryCodeSchema,
  PhoneNumberTypeSchema,
  SearchAvailablePhoneNumbersResponseSchema,
  TagValueSchema,
  UpdatePhoneNumberResponseSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumberRouter = t.router({
  putPhoneNumberPhoneNumberIdContactFlow: t.procedure
    .input(
      v.object({
        PhoneNumberId: v.string(),
        InstanceId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          ),
        ),
        ContactFlowId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description('The identifier of the flow.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumberClaim: t.procedure
    .input(
      v.object({
        TargetArn: v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
          ),
        ),
        PhoneNumber: v.pipe(
          v.pipe(v.string(), v.regex(/\\+[1-9]\\d{1,14}$/)),
          v.description(
            'The phone number you want to claim. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
          ),
        ),
        PhoneNumberDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\W\S_]*/), v.minCodePoints(0), v.maxCodePoints(500)),
            v.description('The description of the phone number.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ),
        ClientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description(
              '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.</p> <p>Pattern: <code>^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$</code> </p>',
            ),
          ),
        ),
      }),
    )
    .output(ClaimPhoneNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumberPhoneNumberId: t.procedure
    .input(v.object({ PhoneNumberId: v.string() }))
    .output(DescribePhoneNumberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPhoneNumberPhoneNumberId: t.procedure
    .input(
      v.object({
        PhoneNumberId: v.string(),
        TargetArn: v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
          ),
        ),
        ClientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description(
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
            ),
          ),
        ),
      }),
    )
    .output(UpdatePhoneNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneNumberPhoneNumberId: t.procedure
    .input(
      v.object({
        PhoneNumberId: v.string(),
        clientToken: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneNumberPhoneNumberIdContactFlowInstanceId: t.procedure
    .input(
      v.object({
        PhoneNumberId: v.string(),
        instanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumberList: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          TargetArn: v.pipe(
            v.string(),
            v.description(
              'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to. If <code>TargetArn</code> input is not provided, this API lists numbers claimed to all the Amazon Connect instances belonging to your account in the same Amazon Web Services Region as the request.',
            ),
          ),
          PhoneNumberCountryCodes: v.pipe(
            v.pipe(v.array(PhoneNumberCountryCodeSchema), v.maxLength(10)),
            v.description('The ISO country code.'),
          ),
          PhoneNumberTypes: v.pipe(
            v.pipe(v.array(PhoneNumberTypeSchema), v.maxLength(2)),
            v.description('The type of phone number.'),
          ),
          PhoneNumberPrefix: v.pipe(
            v.pipe(v.string(), v.regex(/\\+?[0-9]{1,11}/)),
            v.description(
              'The prefix of the phone number. If provided, it must contain <code>+</code> as part of the country code.',
            ),
          ),
        }),
      ),
    )
    .output(ListPhoneNumbersV2ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumberSearchAvailable: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        TargetArn: v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
          ),
        ),
        PhoneNumberCountryCode: v.pipe(
          v.picklist([
            'AF',
            'AL',
            'DZ',
            'AS',
            'AD',
            'AO',
            'AI',
            'AQ',
            'AG',
            'AR',
            'AM',
            'AW',
            'AU',
            'AT',
            'AZ',
            'BS',
            'BH',
            'BD',
            'BB',
            'BY',
            'BE',
            'BZ',
            'BJ',
            'BM',
            'BT',
            'BO',
            'BA',
            'BW',
            'BR',
            'IO',
            'VG',
            'BN',
            'BG',
            'BF',
            'BI',
            'KH',
            'CM',
            'CA',
            'CV',
            'KY',
            'CF',
            'TD',
            'CL',
            'CN',
            'CX',
            'CC',
            'CO',
            'KM',
            'CK',
            'CR',
            'HR',
            'CU',
            'CW',
            'CY',
            'CZ',
            'CD',
            'DK',
            'DJ',
            'DM',
            'DO',
            'TL',
            'EC',
            'EG',
            'SV',
            'GQ',
            'ER',
            'EE',
            'ET',
            'FK',
            'FO',
            'FJ',
            'FI',
            'FR',
            'PF',
            'GA',
            'GM',
            'GE',
            'DE',
            'GH',
            'GI',
            'GR',
            'GL',
            'GD',
            'GU',
            'GT',
            'GG',
            'GN',
            'GW',
            'GY',
            'HT',
            'HN',
            'HK',
            'HU',
            'IS',
            'IN',
            'ID',
            'IR',
            'IQ',
            'IE',
            'IM',
            'IL',
            'IT',
            'CI',
            'JM',
            'JP',
            'JE',
            'JO',
            'KZ',
            'KE',
            'KI',
            'KW',
            'KG',
            'LA',
            'LV',
            'LB',
            'LS',
            'LR',
            'LY',
            'LI',
            'LT',
            'LU',
            'MO',
            'MK',
            'MG',
            'MW',
            'MY',
            'MV',
            'ML',
            'MT',
            'MH',
            'MR',
            'MU',
            'YT',
            'MX',
            'FM',
            'MD',
            'MC',
            'MN',
            'ME',
            'MS',
            'MA',
            'MZ',
            'MM',
            'NA',
            'NR',
            'NP',
            'NL',
            'AN',
            'NC',
            'NZ',
            'NI',
            'NE',
            'NG',
            'NU',
            'KP',
            'MP',
            'NO',
            'OM',
            'PK',
            'PW',
            'PA',
            'PG',
            'PY',
            'PE',
            'PH',
            'PN',
            'PL',
            'PT',
            'PR',
            'QA',
            'CG',
            'RE',
            'RO',
            'RU',
            'RW',
            'BL',
            'SH',
            'KN',
            'LC',
            'MF',
            'PM',
            'VC',
            'WS',
            'SM',
            'ST',
            'SA',
            'SN',
            'RS',
            'SC',
            'SL',
            'SG',
            'SX',
            'SK',
            'SI',
            'SB',
            'SO',
            'ZA',
            'KR',
            'ES',
            'LK',
            'SD',
            'SR',
            'SJ',
            'SZ',
            'SE',
            'CH',
            'SY',
            'TW',
            'TJ',
            'TZ',
            'TH',
            'TG',
            'TK',
            'TO',
            'TT',
            'TN',
            'TR',
            'TM',
            'TC',
            'TV',
            'VI',
            'UG',
            'UA',
            'AE',
            'GB',
            'US',
            'UY',
            'UZ',
            'VU',
            'VA',
            'VE',
            'VN',
            'WF',
            'EH',
            'YE',
            'ZM',
            'ZW',
          ]),
          v.description('The ISO country code.'),
        ),
        PhoneNumberType: v.pipe(
          v.picklist(['TOLL_FREE', 'DID']),
          v.description('The type of phone number.'),
        ),
        PhoneNumberPrefix: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\\+?[0-9]{1,11}/)),
            v.description(
              'The prefix of the phone number. If provided, it must contain <code>+</code> as part of the country code.',
            ),
          ),
        ),
      }),
    )
    .output(SearchAvailablePhoneNumbersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

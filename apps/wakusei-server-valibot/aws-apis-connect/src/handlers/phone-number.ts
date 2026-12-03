import { os } from '@orpc/server'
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

export const putPhoneNumberPhoneNumberIdContactFlow = os
  .route({
    method: 'PUT',
    path: '/phone-number/{PhoneNumberId}/contact-flow',
    description:
      '<p>Associates a flow with a phone number claimed to your Amazon Connect instance.</p> <important> <p>If the number is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>PhoneNumberId</code> URI request parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneNumberClaim = os
  .route({
    method: 'POST',
    path: '/phone-number/claim',
    description:
      '<p>Claims an available phone number to your Amazon Connect instance or traffic distribution group. You can call this API only in the same Amazon Web Services Region where the Amazon Connect instance or traffic distribution group was created.</p> <p>For more information about how to use this operation, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/claim-phone-number.html">Claim a phone number in your country</a> and <a href="https://docs.aws.amazon.com/connect/latest/adminguide/claim-phone-numbers-traffic-distribution-groups.html">Claim phone numbers to traffic distribution groups</a> in the <i>Amazon Connect Administrator Guide</i>. </p> <important> <p>You can call the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_SearchAvailablePhoneNumbers.html">SearchAvailablePhoneNumbers</a> API for available phone numbers that you can claim. Call the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> API to verify the status of a previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimPhoneNumber.html">ClaimPhoneNumber</a> operation.</p> </important>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumberPhoneNumberId = os
  .route({
    method: 'GET',
    path: '/phone-number/{PhoneNumberId}',
    description:
      '<p>Gets details and status of a phone number that’s claimed to your Amazon Connect instance or traffic distribution group.</p> <important> <p>If the number is claimed to a traffic distribution group, and you are calling in the Amazon Web Services Region where the traffic distribution group was created, you can use either a phone number ARN or UUID value for the <code>PhoneNumberId</code> URI request parameter. However, if the number is claimed to a traffic distribution group and you are calling this API in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
    successDescription: 'Success',
  })
  .input(v.object({ PhoneNumberId: v.string() }))
  .output(DescribePhoneNumberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPhoneNumberPhoneNumberId = os
  .route({
    method: 'PUT',
    path: '/phone-number/{PhoneNumberId}',
    description:
      '<p>Updates your claimed phone number from its current Amazon Connect instance or traffic distribution group to another Amazon Connect instance or traffic distribution group in the same Amazon Web Services Region.</p> <important> <p>You can call <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> API to verify the status of a previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation.</p> </important>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneNumberPhoneNumberId = os
  .route({
    method: 'DELETE',
    path: '/phone-number/{PhoneNumberId}',
    description:
      '<p>Releases a phone number previously claimed to an Amazon Connect instance or traffic distribution group. You can call this API only in the Amazon Web Services Region where the number was claimed.</p> <important> <p>To release phone numbers from a traffic distribution group, use the <code>ReleasePhoneNumber</code> API, not the Amazon Connect console.</p> <p>After releasing a phone number, the phone number enters into a cooldown period of 30 days. It cannot be searched for or claimed again until the period has ended. If you accidentally release a phone number, contact Amazon Web Services Support.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      PhoneNumberId: v.string(),
      clientToken: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneNumberPhoneNumberIdContactFlowInstanceId = os
  .route({
    method: 'DELETE',
    path: '/phone-number/{PhoneNumberId}/contact-flow#instanceId',
    description:
      '<p>Removes the flow association from a phone number claimed to your Amazon Connect instance.</p> <important> <p>If the number is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>PhoneNumberId</code> URI request parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      PhoneNumberId: v.string(),
      instanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneNumberList = os
  .route({
    method: 'POST',
    path: '/phone-number/list',
    description:
      '<p>Lists phone numbers claimed to your Amazon Connect instance or traffic distribution group. If the provided <code>TargetArn</code> is a traffic distribution group, you can call this API in both Amazon Web Services Regions associated with traffic distribution group.</p> <p>For more information about phone numbers, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-center-phone-number.html">Set Up Phone Numbers for Your Contact Center</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      TargetArn: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to. If <code>TargetArn</code> input is not provided, this API lists numbers claimed to all the Amazon Connect instances belonging to your account in the same Amazon Web Services Region as the request.',
          ),
        ),
      ),
      PhoneNumberCountryCodes: v.optional(
        v.pipe(
          v.pipe(v.array(PhoneNumberCountryCodeSchema), v.maxLength(10)),
          v.description('The ISO country code.'),
        ),
      ),
      PhoneNumberTypes: v.optional(
        v.pipe(
          v.pipe(v.array(PhoneNumberTypeSchema), v.maxLength(2)),
          v.description('The type of phone number.'),
        ),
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
  .output(ListPhoneNumbersV2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneNumberSearchAvailable = os
  .route({
    method: 'POST',
    path: '/phone-number/search-available',
    description:
      'Searches for available phone numbers that you can claim to your Amazon Connect instance or traffic distribution group. If the provided <code>TargetArn</code> is a traffic distribution group, you can call this API in both Amazon Web Services Regions associated with the traffic distribution group.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

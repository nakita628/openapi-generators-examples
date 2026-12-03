import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ByoPhoneNumberSchema,
  CreateByoPhoneNumberDTOSchema,
  CreateTelnyxPhoneNumberDTOSchema,
  CreateTwilioPhoneNumberDTOSchema,
  CreateVapiPhoneNumberDTOSchema,
  CreateVonagePhoneNumberDTOSchema,
  TelnyxPhoneNumberSchema,
  TwilioPhoneNumberSchema,
  VapiPhoneNumberSchema,
  VonagePhoneNumberSchema,
} from '../components'

export const getPhoneNumber = os
  .route({
    method: 'GET',
    path: '/phone-number',
    tags: ['Phone Numbers'],
    summary: 'List Phone Numbers',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1000'),
      'createdAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(
    type(
      type(
        type(
          type(
            type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
              type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
            ),
          ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
        ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
      ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneNumber = os
  .route({
    method: 'POST',
    path: '/phone-number',
    tags: ['Phone Numbers'],
    summary: 'Create Phone Number',
    successStatus: 201,
  })
  .input(
    type(
      type(
        type(
          type(type(CreateByoPhoneNumberDTOSchema).and({ provider: "'byo-phone-number'" })).or(
            type(CreateTwilioPhoneNumberDTOSchema).and({ provider: "'twilio'" }),
          ),
        ).or(type(CreateVonagePhoneNumberDTOSchema).and({ provider: "'vonage'" })),
      ).or(type(CreateVapiPhoneNumberDTOSchema).and({ provider: "'vapi'" })),
    ).or(type(CreateTelnyxPhoneNumberDTOSchema).and({ provider: "'telnyx'" })),
  )
  .output(
    type(
      type(
        type(
          type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
            type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
          ),
        ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
      ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
    ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumberId = os
  .route({
    method: 'GET',
    path: '/phone-number/{id}',
    tags: ['Phone Numbers'],
    summary: 'Get Phone Number',
  })
  .input(type({ id: type('string.uuid') }))
  .output(
    type(
      type(
        type(
          type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
            type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
          ),
        ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
      ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
    ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneNumberId = os
  .route({
    method: 'DELETE',
    path: '/phone-number/{id}',
    tags: ['Phone Numbers'],
    summary: 'Delete Phone Number',
  })
  .input(type({ id: type('string.uuid') }))
  .output(
    type(
      type(
        type(
          type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
            type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
          ),
        ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
      ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
    ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneNumberId = os
  .route({
    method: 'PATCH',
    path: '/phone-number/{id}',
    tags: ['Phone Numbers'],
    summary: 'Update Phone Number',
  })
  .input(type({ id: type('string.uuid') }))
  .output(
    type(
      type(
        type(
          type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
            type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
          ),
        ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
      ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
    ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

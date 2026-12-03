import { os } from '@orpc/server'
import { type } from 'arktype'
import { ContactIdResponseSchema, DescribeContactResponseSchema, StringSchema } from '../components'

export const getContactContactId = os
  .route({
    method: 'GET',
    path: '/contact/{contactId}',
    description: 'Describes an existing contact.',
    successDescription: 'Success',
  })
  .input(
    type({
      contactId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DescribeContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactContactId = os
  .route({
    method: 'DELETE',
    path: '/contact/{contactId}',
    description: 'Cancels a contact with a specified contact ID.',
    successDescription: 'Success',
  })
  .input(
    type({
      contactId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(ContactIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContact = os
  .route({
    method: 'POST',
    path: '/contact',
    description: 'Reserves a contact using specified parameters.',
    successDescription: 'Success',
  })
  .input(
    type({
      endTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('End time of a contact in UTC.'),
      groundStation: type('string')
        .and(/^[ a-zA-Z0-9-._:=]{4,256}$/)
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('Name of a ground station.'),
      missionProfileArn: type('string').describe('ARN of a mission profile.'),
      satelliteArn: type('string').describe('ARN of a satellite'),
      startTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Start time of a contact in UTC.'),
      'tags?': type({ '[string]': StringSchema }).describe('Tags assigned to a contact.'),
    }),
  )
  .output(ContactIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

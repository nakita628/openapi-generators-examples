import { os } from '@orpc/server'
import * as v from 'valibot'
import { ContactIdResponseSchema, DescribeContactResponseSchema, StringSchema } from '../components'

export const getContactContactId = os
  .route({
    method: 'GET',
    path: '/contact/{contactId}',
    description: 'Describes an existing contact.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      contactId: v.pipe(
        v.string(),
        v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      contactId: v.pipe(
        v.string(),
        v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('End time of a contact in UTC.'),
      ),
      groundStation: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[ a-zA-Z0-9-._:=]{4,256}$/),
          v.minCodePoints(4),
          v.maxCodePoints(500),
        ),
        v.description('Name of a ground station.'),
      ),
      missionProfileArn: v.pipe(v.string(), v.description('ARN of a mission profile.')),
      satelliteArn: v.pipe(v.string(), v.description('ARN of a satellite')),
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start time of a contact in UTC.'),
      ),
      tags: v.optional(
        v.pipe(v.record(v.string(), StringSchema), v.description('Tags assigned to a contact.')),
      ),
    }),
  )
  .output(ContactIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

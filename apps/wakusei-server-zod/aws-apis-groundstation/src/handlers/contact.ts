import { os } from '@orpc/server'
import * as z from 'zod'
import { ContactIdResponseSchema, DescribeContactResponseSchema, StringSchema } from '../components'

export const getContactContactId = os
  .route({
    method: 'GET',
    path: '/contact/{contactId}',
    description: 'Describes an existing contact.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      contactId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .min(1)
        .max(128),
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
    z.object({
      contactId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .min(1)
        .max(128),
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
    z.object({
      endTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'End time of a contact in UTC.' }),
      groundStation: z
        .string()
        .regex(/^[ a-zA-Z0-9-._:=]{4,256}$/)
        .min(4)
        .max(500)
        .meta({ description: 'Name of a ground station.' }),
      missionProfileArn: z.string().meta({ description: 'ARN of a mission profile.' }),
      satelliteArn: z.string().meta({ description: 'ARN of a satellite' }),
      startTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Start time of a contact in UTC.' }),
      tags: z
        .record(z.string(), StringSchema)
        .meta({ description: 'Tags assigned to a contact.' })
        .exactOptional(),
    }),
  )
  .output(ContactIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

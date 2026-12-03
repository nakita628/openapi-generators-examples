import * as z from 'zod'

export const OBEventLink1Schema = z
  .strictObject({
    link: z.string().meta({ description: 'Resource link.' }),
    version: z.string().min(1).max(10).meta({ description: 'Resource version.' }),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({ description: 'Resource links to other available versions of the resource.' })

export type OBEventLink1Schema = z.infer<typeof OBEventLink1Schema>

export const OBEventSubject1Schema = z
  .strictObject({
    'http://openbanking.org.uk/rid': z
      .string()
      .min(1)
      .max(128)
      .meta({ description: 'Resource Id for the updated resource.' }),
    'http://openbanking.org.uk/rlk': z
      .array(OBEventLink1Schema)
      .min(1)
      .meta({ description: 'Resource links to other available versions of the resource.' }),
    'http://openbanking.org.uk/rty': z
      .string()
      .min(1)
      .max(128)
      .meta({ description: 'Resource Type for the updated resource.' }),
    subject_type: z
      .string()
      .min(1)
      .max(128)
      .meta({ description: 'Subject type for the updated resource. ' }),
  })
  .meta({ description: 'The resource-update event.' })

export type OBEventSubject1Schema = z.infer<typeof OBEventSubject1Schema>

export const OBEventResourceUpdate1Schema = z
  .strictObject({ subject: OBEventSubject1Schema })
  .meta({ description: 'Resource-Update Event.' })

export type OBEventResourceUpdate1Schema = z.infer<typeof OBEventResourceUpdate1Schema>

export const OBEvent1Schema = z
  .strictObject({ 'urn:uk:org:openbanking:events:resource-update': OBEventResourceUpdate1Schema })
  .meta({ description: 'Events.' })

export type OBEvent1Schema = z.infer<typeof OBEvent1Schema>

export const OBEventNotification1Schema = z
  .strictObject({
    aud: z.string().min(1).max(128).meta({ description: 'Audience.' }),
    events: OBEvent1Schema,
    iat: z.int32().min(0).meta({ description: 'Issued At. ' }),
    iss: z.string().meta({ description: 'Issuer.' }),
    jti: z.string().min(1).max(128).meta({ description: 'JWT ID.' }),
    sub: z.url().meta({ description: 'Subject' }),
    toe: z.int32().min(0).meta({ description: 'Time of Event.' }),
    txn: z.string().min(1).max(128).meta({ description: 'Transaction Identifier.' }),
  })
  .meta({ description: 'The resource-update event.' })

export type OBEventNotification1Schema = z.infer<typeof OBEventNotification1Schema>

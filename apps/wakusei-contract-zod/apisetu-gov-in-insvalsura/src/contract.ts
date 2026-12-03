import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postSkcerCertificate: oc
    .route({
      method: 'POST',
      path: '/skcer/certificate',
      tags: ['APIs'],
      summary: 'Skill Certificate',
      description: 'API to verify Skill Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            coursename: z
              .string()
              .meta({
                description: 'coursename',
                examples: [
                  'DEDH P,GI S,GI W,MESC,LCOM EW,LCOM Tac,CHME Q,AA/APP,SSR/NAM,Direct Entry El,ITSC S',
                ],
              }),
            personalno: z.string().meta({ description: 'Personal No', examples: ['12345-T'] }),
            unit: z
              .string()
              .meta({
                description: 'Unit Name',
                examples: ['Valsura,Shivaji,Dronacharya,SignalSchool,NIAT'],
              }),
          })
          .exactOptional(),
        consentArtifact: ConsentArtifactSchemaSchema.exactOptional(),
        format: z
          .literal('pdf')
          .meta({ description: 'The format of the certificate in response.' }),
        txnId: z
          .uuid()
          .meta({
            description:
              'A unique transaction id for this request in UUID format. It is used for tracking the request.',
            examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
          }),
      }),
    ),
  postSkmstCertificate: oc
    .route({
      method: 'POST',
      path: '/skmst/certificate',
      tags: ['APIs'],
      summary: 'Skill Marksheet/ Score Card',
      description: 'API to verify Skill Marksheet/ Score Card.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            coursename: z
              .string()
              .meta({
                description: 'coursename',
                examples: [
                  'DEDH P,GI S,GI W,MESC,LCOM EW,LCOM Tac,CHME Q,AA/APP,SSR/NAM,Direct Entry El,ITSC S',
                ],
              }),
            personalno: z.string().meta({ description: 'Personal No', examples: ['12345-T'] }),
            unit: z
              .string()
              .meta({
                description: 'Unit Name',
                examples: ['Valsura,Shivaji,Dronacharya,SignalSchool,NIAT'],
              }),
          })
          .exactOptional(),
        consentArtifact: ConsentArtifactSchemaSchema.exactOptional(),
        format: z
          .literal('pdf')
          .meta({ description: 'The format of the certificate in response.' }),
        txnId: z
          .uuid()
          .meta({
            description:
              'A unique transaction id for this request in UUID format. It is used for tracking the request.',
            examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
          }),
      }),
    ),
}

import { os } from '@orpc/server'
import * as z from 'zod'
import { PACERImportCaseSchema } from '../components'

export const getPacerImportCaseByCourtUsingCaseNumber = os
  .route({
    method: 'GET',
    path: '/pacer/importCaseByCourtUsingCaseNumber',
    tags: ['PACER API'],
    summary: 'Find PACER Case for a requested Case Number and Court.',
    description:
      'Importing a Case in PACER using the court id and case number. \n\n\tWorkflow: \n\n\t\t1.This API will return the Find Case results from the court site in a form of array of UniCourt Case Objects. These case objects will consists only Meta information of the case if not already present in the UniCourt Database. \n\n\t\t2.To get the full updated case information one will have to request the caseUpdate API by passing the caseId. \n\n\tNote: \n\n\t\t1.Charges for Find Case in District, Bankruptcy and National Courts is free. Find case for Appeal Courts will be charged at minimum rate of $0.1. The fee charged by the court for find case can be found in the response of this API in the field courtFee. \n\n\t\t2.The results of the search has less Meta information in case objects compared to the Meta information of cases found using the PCL search APIs.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      pacerUserId: z
        .string()
        .min(6)
        .max(20)
        .meta({ examples: ['johndoe'] }),
      pacerClientCode: z
        .string()
        .min(1)
        .max(32)
        .meta({ examples: ['john'] }),
      caseNumber: z
        .string()
        .min(3)
        .max(50)
        .meta({ examples: ['2:15-mc-12345'] }),
      courtId: z.string().length(18),
    }),
  )
  .output(PACERImportCaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

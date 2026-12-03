import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphAgreementAcceptanceCollectionResponseSchema,
  MicrosoftGraphAgreementAcceptanceSchema,
} from '../components'

const t = initTRPC.create()

export const agreementAcceptancesRouter = t.router({
  getAgreementAcceptances: t.procedure
    .input(
      z.object({
        $search: z.string().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'agreementFileId',
              'agreementId',
              'deviceDisplayName',
              'deviceId',
              'deviceOSType',
              'deviceOSVersion',
              'expirationDateTime',
              'recordedDateTime',
              'state',
              'userDisplayName',
              'userEmail',
              'userId',
              'userPrincipalName',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementAcceptances: t.procedure
    .input(MicrosoftGraphAgreementAcceptanceSchema)
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      z.object({
        'agreementAcceptance-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'agreementFileId',
              'agreementId',
              'deviceDisplayName',
              'deviceId',
              'deviceOSType',
              'deviceOSVersion',
              'expirationDateTime',
              'recordedDateTime',
              'state',
              'userDisplayName',
              'userEmail',
              'userId',
              'userPrincipalName',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(z.object({ 'agreementAcceptance-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      z.object({
        'agreementAcceptance-id': z.string(),
        body: MicrosoftGraphAgreementAcceptanceSchema,
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

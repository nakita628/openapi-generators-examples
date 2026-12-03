import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeactivateType = os
  .route({
    method: 'GET',
    path: '/#Action=DeactivateType',
    description:
      "<p>Deactivates a public extension that was previously activated in this account and Region.</p> <p>Once deactivated, an extension can't be used in any CloudFormation operation. This includes stack update operations where the stack template includes the extension, even if no updates are being made to the extension. In addition, deactivated extensions aren't automatically updated if a new version of the extension is released.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      TypeName: z
        .string()
        .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .min(10)
        .max(204)
        .exactOptional(),
      Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
      Arn: z
        .string()
        .regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
        .max(1024)
        .exactOptional(),
      Action: z.literal('DeactivateType'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeactivateType = os
  .route({
    method: 'POST',
    path: '/#Action=DeactivateType',
    description:
      "<p>Deactivates a public extension that was previously activated in this account and Region.</p> <p>Once deactivated, an extension can't be used in any CloudFormation operation. This includes stack update operations where the stack template includes the extension, even if no updates are being made to the extension. In addition, deactivated extensions aren't automatically updated if a new version of the extension is released.</p>",
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeactivateType'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

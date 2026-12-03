import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDisassociateRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateRouteTable',
    description:
      '<p>Disassociates a subnet or gateway from a route table.</p> <p>After you perform this action, the subnet no longer uses the routes in the route table. Instead, it uses the routes in the VPC\'s main route table. For more information about route tables, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AssociationId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DisassociateRouteTable'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateRouteTable',
    description:
      '<p>Disassociates a subnet or gateway from a route table.</p> <p>After you perform this action, the subnet no longer uses the routes in the route table. Instead, it uses the routes in the VPC\'s main route table. For more information about route tables, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DisassociateRouteTable'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

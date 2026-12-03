import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteBlueGreenDeployment = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteBlueGreenDeployment',
    description:
      '<p>Deletes a blue/green deployment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      BlueGreenDeploymentIdentifier: z
        .string()
        .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
        .min(1)
        .max(255),
      DeleteTarget: z.stringbool().exactOptional(),
      Action: z.literal('DeleteBlueGreenDeployment'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteBlueGreenDeployment = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteBlueGreenDeployment',
    description:
      '<p>Deletes a blue/green deployment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteBlueGreenDeployment'), Version: z.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

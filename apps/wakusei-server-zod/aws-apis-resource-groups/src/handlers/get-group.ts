import { os } from '@orpc/server'
import * as z from 'zod'
import { GetGroupOutputSchema } from '../components'

export const postGetGroup = os
  .route({
    method: 'POST',
    path: '/get-group',
    description:
      '<p>Returns information about a specified resource group.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:GetGroup</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GroupName: z
        .string()
        .regex(/[a-zA-Z0-9_\.-]+/)
        .min(1)
        .max(300)
        .meta({
          description: "Deprecated - don't use this parameter. Use <code>Group</code> instead.",
        })
        .exactOptional(),
      Group: z
        .string()
        .regex(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .min(1)
        .max(1600)
        .meta({ description: 'The name or the ARN of the resource group to retrieve.' })
        .exactOptional(),
    }),
  )
  .output(GetGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

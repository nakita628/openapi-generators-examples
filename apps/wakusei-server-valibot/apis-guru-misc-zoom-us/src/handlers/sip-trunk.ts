import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSipTrunkNumbers = os
  .route({
    method: 'GET',
    path: '/sip_trunk/numbers',
    tags: ['SIP Connected Audio'],
    summary: 'List SIP trunk numbers',
    description:
      "With SIP-connected audio, Zoom establishes a SIP trunk (a network connection specifically designed to make and deliver phone calls) over a direct and private connection between the customer’s network and the Zoom cloud. Meeting participants that dial into a meeting or have the meeting call them, and are On-Net from the perspective of the customers' IP telephony network, will be connected over this trunk rather than over the PSTN. <br><br>Use this API to list all the numbers that are configured for SIP Connected Audio in a Zoom Account.\n\n**Prerequisites:**<br>\n* Pro or a higher account with SIP Connected Audio plan enabled.\n* The account must be a master account<br>\n**Scopes:** `sip_trunk:master`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successDescription: '* **HTTP Status Code:** `200` **OK**<br>\nList of numbers returned.',
  })
  .output(
    v.partial(
      v.object({
        phone_numbers: v.array(
          v.partial(
            v.object({
              country: v.pipe(v.string(), v.description('Country ID (example: US)')),
              number: v.pipe(v.string(), v.description('Phone number')),
            }),
          ),
        ),
        total_records: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of records returned.'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

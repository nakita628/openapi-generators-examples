import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ContactSchema,
  ConvertVisitorRequestSchema,
  UpdateVisitorRequestSchema,
  VisitorSchema,
} from '../components'

export const getVisitors = os
  .route({
    method: 'GET',
    path: '/visitors',
    tags: ['Visitors'],
    summary: 'Retrieve a visitor with User ID',
    description:
      'You can fetch the details of a single visitor.\n\nRequires the `read_single_user`, `read_users_companies` or `read_write_users` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(type({ user_id: type('string') }))
  .output(VisitorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVisitors = os
  .route({
    method: 'PUT',
    path: '/visitors',
    tags: ['Visitors'],
    summary: 'Update a visitor',
    description:
      'Sending a PUT request to `/visitors` will result in an update of an existing Visitor.\n\n**Option 1.** You can update a visitor by passing in the `user_id` of the visitor in the Request body.\n\n**Option 2.** You can update a visitor by passing in the `id` of the visitor in the Request body.\n\nSending an `email` promotes the visitor to a lead. When that happens the response is a contact object with a `role` of `lead`, not a visitor object.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(UpdateVisitorRequestSchema)
  .output(VisitorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVisitorsConvert = os
  .route({
    method: 'POST',
    path: '/visitors/convert',
    tags: ['Visitors'],
    summary: 'Convert a visitor',
    description:
      "You can merge a Visitor to a Contact of role type `lead` or `user`.\n\n> 📘 What happens upon a visitor being converted?\n>\n> If the User exists, then the Visitor will be merged into it, the Visitor deleted and the User returned. If the User does not exist, the Visitor will be converted to a User, with the User identifiers replacing it's Visitor identifiers.\n\nIdentify the visitor with `visitor.id` or `visitor.user_id`. The `user` object is required when `type` is `user`, and is not read when `type` is `lead`.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n",
    successDescription: 'successful',
  })
  .input(ConvertVisitorRequestSchema)
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

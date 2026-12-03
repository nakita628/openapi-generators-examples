import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ContactGroupSchema,
  ContactGroupsSchema,
  ContactSchema,
  ContactsSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

export const getContactGroups = os
  .route({
    method: 'GET',
    path: '/ContactGroups',
    tags: ['Accounting'],
    summary: 'Retrieves the contact Id and name of each contact group',
    successDescription: 'Success - return response of type Contact Groups array of Contact Group',
  })
  .input(v.object({ where: v.optional(v.string()), order: v.optional(v.string()) }))
  .output(ContactGroupsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContactGroups = os
  .route({
    method: 'PUT',
    path: '/ContactGroups',
    tags: ['Accounting'],
    summary: 'Creates a contact group',
    successDescription:
      'Success - return response of type Contact Groups array of newly created Contact Group',
  })
  .input(ContactGroupsSchema)
  .output(ContactGroupsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactGroupsContactGroupID = os
  .route({
    method: 'GET',
    path: '/ContactGroups/{ContactGroupID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific contact group by using a unique contact group Id',
    successDescription:
      'Success - return response of type Contact Groups array with a specific Contact Group',
  })
  .input(
    v.object({
      ContactGroupID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ContactGroupsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactGroupsContactGroupID = os
  .route({
    method: 'POST',
    path: '/ContactGroups/{ContactGroupID}',
    tags: ['Accounting'],
    summary: 'Updates a specific contact group',
    successDescription:
      'Success - return response of type Contact Groups array of updated Contact Group',
  })
  .input(
    v.object({
      ContactGroupID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ContactGroups: v.optional(v.array(ContactGroupSchema)),
    }),
  )
  .output(ContactGroupsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContactGroupsContactGroupIDContacts = os
  .route({
    method: 'PUT',
    path: '/ContactGroups/{ContactGroupID}/Contacts',
    tags: ['Accounting'],
    summary: 'Creates contacts to a specific contact group',
    successDescription: 'Success - return response of type Contacts array of added Contacts',
  })
  .input(
    v.object({
      ContactGroupID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      pagination: v.optional(PaginationSchema),
      Warnings: v.optional(
        v.pipe(
          v.array(ValidationErrorSchema),
          v.description('Displays array of warning messages from the API'),
        ),
      ),
      Contacts: v.optional(v.array(ContactSchema)),
    }),
  )
  .output(ContactsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactGroupsContactGroupIDContacts = os
  .route({
    method: 'DELETE',
    path: '/ContactGroups/{ContactGroupID}/Contacts',
    tags: ['Accounting'],
    summary: 'Deletes all contacts from a specific contact group',
    successStatus: 204,
    successDescription: 'Success - return response 204 no content',
  })
  .input(
    v.object({
      ContactGroupID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactGroupsContactGroupIDContactsContactID = os
  .route({
    method: 'DELETE',
    path: '/ContactGroups/{ContactGroupID}/Contacts/{ContactID}',
    tags: ['Accounting'],
    summary: 'Deletes a specific contact from a contact group using a unique contact Id',
    successStatus: 204,
    successDescription: 'Success - return response 204 no content',
  })
  .input(
    v.object({
      ContactGroupID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ContactID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

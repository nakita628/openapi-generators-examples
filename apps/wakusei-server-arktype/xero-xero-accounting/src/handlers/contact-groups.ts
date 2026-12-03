import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'where?': type('string'), 'order?': type('string') }))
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
  .input(type({ ContactGroupID: type('string.uuid') }))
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
    type({
      ContactGroupID: type('string.uuid'),
      'ContactGroups?': type(ContactGroupSchema).array(),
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
    type({
      ContactGroupID: type('string.uuid'),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'Contacts?': type(ContactSchema).array(),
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
  .input(type({ ContactGroupID: type('string.uuid') }))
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
  .input(type({ ContactGroupID: type('string.uuid'), ContactID: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

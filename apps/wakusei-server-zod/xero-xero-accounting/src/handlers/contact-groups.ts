import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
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
  .input(z.object({ ContactGroupID: z.uuid() }))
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
    z.object({
      ContactGroupID: z.uuid(),
      ContactGroups: z.array(ContactGroupSchema).exactOptional(),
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
    z.object({
      ContactGroupID: z.uuid(),
      pagination: PaginationSchema.exactOptional(),
      Warnings: z
        .array(ValidationErrorSchema)
        .meta({ description: 'Displays array of warning messages from the API' })
        .exactOptional(),
      Contacts: z.array(ContactSchema).exactOptional(),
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
  .input(z.object({ ContactGroupID: z.uuid() }))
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
  .input(z.object({ ContactGroupID: z.uuid(), ContactID: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

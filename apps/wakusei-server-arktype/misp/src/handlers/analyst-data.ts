import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AnalystDataIDSchema,
  AnalystDataTypeSchema,
  AnalystNoteSchema,
  AnalystObjectTypeSchema,
  AnalystOpinionSchema,
  AnalystRelationshipSchema,
  MinimalAnalystDataEmptySchema,
  MinimalAnalystDataSchema,
  OrganisationNameSchema,
  UUIDSchema,
} from '../components'

export const postAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectType = os
  .route({
    method: 'POST',
    path: '/analystData/add/{analystType}/{analystObjectUUID}/{analystObjectType}',
    tags: ['Analyst Data'],
    summary: 'Add analyst data',
    successDescription:
      'An analyst data. Could be a Note, Opinion or Relationship depending on the `analystType` parameter',
  })
  .input(
    type({
      analystType: AnalystDataTypeSchema,
      analystObjectUUID: UUIDSchema,
      analystObjectType: AnalystObjectTypeSchema,
    }),
  )
  .output(type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalystDataEditAnalystTypeAnalystDataID = os
  .route({
    method: 'POST',
    path: '/analystData/edit/{analystType}/{analystDataID}',
    tags: ['Analyst Data'],
    summary: 'Edit analyst data',
    successDescription:
      'An analyst data. Could be a Note, Opinion or Relationship depending on the `analystType` parameter',
  })
  .input(
    type({
      analystType: AnalystDataTypeSchema,
      analystDataID: type(AnalystDataIDSchema).or(UUIDSchema),
    }),
  )
  .output(type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAnalystDataDeleteAnalystTypeAnalystDataID = os
  .route({
    method: 'DELETE',
    path: '/analystData/delete/{analystType}/{analystDataID}',
    tags: ['Analyst Data'],
    summary: 'Delete Analyst data',
    successDescription: 'Delete analyst data response',
  })
  .input(
    type({
      analystType: AnalystDataTypeSchema,
      analystDataID: type(AnalystDataIDSchema).or(UUIDSchema),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalystDataIndexAnalystType = os
  .route({
    method: 'GET',
    path: '/analystData/index/{analystType}',
    tags: ['Analyst Data'],
    summary: 'List Analyst data',
    successDescription: 'A list of Analyst Data',
  })
  .input(type({ analystType: AnalystDataTypeSchema }))
  .output(
    type(
      type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalystDataViewAnalystTypeAnalystDataID = os
  .route({
    method: 'GET',
    path: '/analystData/view/{analystType}/{analystDataID}',
    tags: ['Analyst Data'],
    summary: 'Get Analyst Data by ID',
    successDescription:
      'An analyst data. Could be a Note, Opinion or Relationship depending on the `analystType` parameter',
  })
  .input(
    type({
      analystType: AnalystDataTypeSchema,
      analystDataID: type(AnalystDataIDSchema).or(UUIDSchema),
    }),
  )
  .output(type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalystDataIndexMinimal = os
  .route({
    method: 'POST',
    path: '/analystData/indexMinimal',
    tags: ['Analyst Data'],
    summary: 'List minimal Analyst data',
    successDescription:
      'An list of Analyst Data UUIDs are the keys and their timestamp are in date format. Example: `{` `uuid`: `YYYY-MM-DD HH:mm:ss` `}`.',
  })
  .input(
    type({ 'orgc_name?': type(OrganisationNameSchema).or(type(OrganisationNameSchema).array()) }),
  )
  .output(type(MinimalAnalystDataSchema).or(MinimalAnalystDataEmptySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

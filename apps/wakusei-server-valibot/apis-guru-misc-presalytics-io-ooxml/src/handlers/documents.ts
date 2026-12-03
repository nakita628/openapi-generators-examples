import { os } from '@orpc/server'
import * as v from 'valibot'
import { ChildObjectsSchema, DocumentSchema, DocumentTypeSchema } from '../components'

export const postDocuments = os
  .route({
    method: 'POST',
    path: '/Documents',
    tags: ['Documents'],
    summary: 'Documents: Upload',
    description: 'Upload an OpenOfficeXml document (e.g., .xlsx, .pptx) for processing by the API.',
    successDescription: 'Success',
  })
  .output(v.array(DocumentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsChildObjectsId = os
  .route({
    method: 'GET',
    path: '/Documents/ChildObjects/{id}',
    tags: ['Documents'],
    summary: 'DocumentsController: Get Dependent Objects Tree',
    description:
      'This endpoint is helpful for helping users and bots identify dependent objects to this DocumentsController and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(''),
      ),
    }),
  )
  .output(v.array(ChildObjectsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsCloneId = os
  .route({
    method: 'POST',
    path: '/Documents/Clone/{id}',
    tags: ['Documents'],
    summary: 'Documents: Clone an existing Ooxml Document to new Parent Story',
    description: 'Clone A Document that has already been uploaded to a new Story',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('the Source document Id'),
      ),
      storyId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentType = os
  .route({
    method: 'GET',
    path: '/Documents/DocumentType',
    tags: ['Documents/DocumentType'],
    summary: 'DocumentType: List All Possible Types',
    description:
      'List Types: Use this method to retreive a list of possible options for the DocumentType type. Use the Id from oneof the returned elements on to make changes to elements in the Documents object space.',
    successDescription: 'Success',
  })
  .output(v.array(DocumentTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentTypeTypeIdTypeId = os
  .route({
    method: 'GET',
    path: '/Documents/DocumentType/TypeId/{type_id}',
    tags: ['Documents/DocumentType'],
    summary: 'DocumentType: Get By Type Id',
    description:
      'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      type_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(DocumentTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDocumentTypeId = os
  .route({
    method: 'GET',
    path: '/Documents/DocumentType/{id}',
    tags: ['Documents/DocumentType'],
    summary: 'DocumentType: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a DocumentType object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(''),
      ),
    }),
  )
  .output(DocumentTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsDownloadId = os
  .route({
    method: 'GET',
    path: '/Documents/Download/{id}',
    tags: ['Documents'],
    summary: 'Documents: Download',
    description: 'Download the into a bytestream for client-side processing.',
    successDescription: 'Returns an updated version of the OpenOffice Xml file',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      orginal: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsId = os
  .route({
    method: 'GET',
    path: '/Documents/{id}',
    tags: ['Documents'],
    summary: 'Documents: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a Documents object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(''),
      ),
    }),
  )
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDocumentsId = os
  .route({
    method: 'DELETE',
    path: '/Documents/{id}',
    tags: ['Documents'],
    summary: 'Documents: Delete by Id',
    description:
      'Permantly delete a document from the Ooxml Automation API. Note that is does not make changes to the related Presalytics APIs.\r\nPlease use the delete endpoint in the story API to ensure that stories are not left with orphaned references to the Ooxml Automation API.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(''),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

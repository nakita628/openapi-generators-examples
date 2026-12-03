import { os } from '@orpc/server'
import { InputCollectionConversionXMLSchema, OutputStringSchema } from '../components'

export const postCollectionToXML = os
  .route({
    method: 'POST',
    path: '/CollectionToXML',
    tags: ['Collections'],
    summary: 'Collections - Collection to XML',
    description: 'Convert a collection to an XML string',
  })
  .input(InputCollectionConversionXMLSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

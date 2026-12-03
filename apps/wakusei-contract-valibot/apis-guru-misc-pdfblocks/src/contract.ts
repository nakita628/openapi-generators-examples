import { oc } from '@orpc/contract'

export const contract = {
  postV1AddPassword: oc.route({
    method: 'POST',
    path: '/v1/add_password',
    summary: 'Add a password to a PDF',
    description:
      'Protect a PDF document with a password. Encrypt the PDF document to prevent unauthorized access.',
    successDescription: 'The document was processed succesfully.',
  }),
  postV1AddRestrictions: oc.route({
    method: 'POST',
    path: '/v1/add_restrictions',
    summary: 'Add restrictions to a PDF',
    description: 'Add restrictions to prevent copying, printing, and modifying a PDF document.',
    successDescription: 'The document was processed succesfully.',
  }),
  postV1AddWatermarkImage: oc.route({
    method: 'POST',
    path: '/v1/add_watermark/image',
    summary: 'Add an image watermark to a PDF',
    description: 'Add an image watermark to each page of a PDF document.',
    successDescription: 'The document was processed succesfully.',
  }),
  postV1AddWatermarkText: oc.route({
    method: 'POST',
    path: '/v1/add_watermark/text',
    summary: 'Add a text watermark to a PDF',
    description:
      'Add a text watermark to each page of a PDF document. Choose from several watermark templates.',
    successDescription: 'The document was processed succesfully.',
  }),
  postV1ExtractPages: oc.route({
    method: 'POST',
    path: '/v1/extract_pages',
    summary: 'Extract pages from a PDF',
    description: 'Extract one or more pages from a PDF document.',
    successDescription: 'The document was processed succesfully.',
  }),
  postV1MergeDocuments: oc.route({
    method: 'POST',
    path: '/v1/merge_documents',
    summary: 'Merge PDF documents',
    description: 'Combine multiple PDF documents into a single PDF document.',
    successDescription: 'The document was processed succesfully.',
  }),
  postV1RemovePages: oc.route({
    method: 'POST',
    path: '/v1/remove_pages',
    summary: 'Remove pages from a PDF',
    description: 'Remove one or more pages from a PDF document.',
    successDescription: 'The document was processed succesfully.',
  }),
  postV1RemovePassword: oc.route({
    method: 'POST',
    path: '/v1/remove_password',
    summary: 'Remove the password from a PDF',
    description:
      'Remove the password from an encrypted PDF document. The PDF document will no longer require a password to open.',
    successDescription: 'The document was processed succesfully.',
  }),
  postV1RemoveRestrictions: oc.route({
    method: 'POST',
    path: '/v1/remove_restrictions',
    summary: 'Remove the restrictions from a PDF',
    description: 'Remove all the restrictions from a PDF document.',
    successDescription: 'The document was processed succesfully.',
  }),
  postV1RemoveSignatures: oc.route({
    method: 'POST',
    path: '/v1/remove_signatures',
    summary: 'Remove the signatures from a PDF',
    description: 'Remove the cryptographic signatures and timestamps from a PDF document.',
    successDescription: 'The document was processed succesfully.',
  }),
  postV1ReversePages: oc.route({
    method: 'POST',
    path: '/v1/reverse_pages',
    summary: 'Reverse the pages of a PDF',
    description: 'Reverse the order of the pages of a PDF document.',
    successDescription: 'The document was processed succesfully.',
  }),
  postV1RotatePages: oc.route({
    method: 'POST',
    path: '/v1/rotate_pages',
    summary: 'Rotate pages in a PDF',
    description: 'Rotate one or more pages in a PDF document.',
    successDescription: 'The document was processed succesfully.',
  }),
}

import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  FaceRecognitionResponseSchema,
  FacesResponseSchema,
  GenericResponseSchema,
} from '../components'

export const getFaces = os
  .route({
    method: 'GET',
    path: '/faces',
    tags: ['Classification'],
    summary: 'Get all registered faces',
    description:
      '**Access:** Admin role required.\n\nReturns a dictionary mapping face names to lists of image filenames.\n    Each key represents a registered face name, and the value is a list of image\n    files associated with that face. Supported image formats include .webp, .png,\n    .jpg, and .jpeg.',
    successDescription: 'Successful Response',
  })
  .output(FacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFacesReprocess = os
  .route({
    method: 'POST',
    path: '/faces/reprocess',
    tags: ['Classification'],
    summary: 'Reprocess a face training image',
    description:
      '**Access:** Admin role required.\n\nReprocesses a face training image to update the prediction.\n    Requires face recognition to be enabled in the configuration. The training file\n    must exist in the faces/train directory. Returns a success response or an error\n    message if face recognition is not enabled or the training file is invalid.',
    successDescription: 'Successful Response',
  })
  .input(v.any())
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFacesTrainNameClassify = os
  .route({
    method: 'POST',
    path: '/faces/train/{name}/classify',
    tags: ['Classification'],
    summary: 'Classify and save a face training image',
    description:
      "**Access:** Admin role required.\n\nAdds a training image to a specific face name for face recognition.\n    Accepts either a training file from the train directory or an event_id to extract\n    the face from. The image is saved to the face's directory and the face classifier\n    is cleared to incorporate the new training data. Returns a success message with\n    the new filename or an error if face recognition is not enabled, the file/event\n    is invalid, or the face cannot be extracted.",
    successDescription: 'Successful Response',
  })
  .input(v.object({ name: v.string() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFacesNameCreate = os
  .route({
    method: 'POST',
    path: '/faces/{name}/create',
    tags: ['Classification'],
    summary: 'Create a new face name',
    description:
      '**Access:** Admin role required.\n\nCreates a new folder for a face name in the faces directory.\n    This is used to organize face training images. The face name is sanitized and\n    spaces are replaced with underscores. Returns a success message or an error if\n    face recognition is not enabled.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ name: v.string() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFacesNameRegister = os
  .route({
    method: 'POST',
    path: '/faces/{name}/register',
    tags: ['Classification'],
    summary: 'Register a face image',
    description:
      '**Access:** Admin role required.\n\nRegisters a face image for a specific face name by uploading an image file.\n    The uploaded image is processed and added to the face recognition system. Returns a\n    success response with details about the registration, or an error if face recognition\n    is not enabled or the image cannot be processed.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ name: v.string() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFacesRecognize = os
  .route({
    method: 'POST',
    path: '/faces/recognize',
    tags: ['Classification'],
    summary: 'Recognize a face from an uploaded image',
    description:
      '**Access:** Admin role required.\n\nRecognizes a face from an uploaded image file by comparing it against\n    registered faces in the system. Returns the recognized face name and confidence score,\n    or an error if face recognition is not enabled or the image cannot be processed.',
    successDescription: 'Successful Response',
  })
  .output(FaceRecognitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFacesNameReclassify = os
  .route({
    method: 'POST',
    path: '/faces/{name}/reclassify',
    tags: ['Classification'],
    summary: 'Reclassify a face image to a different name',
    description:
      "**Access:** Admin role required.\n\nMoves a single face image from one person's folder to another.\n    The image is moved and renamed, and the face classifier is cleared to\n    incorporate the change. Returns a success message or an error if the\n    image or target name is invalid.",
    successDescription: 'Successful Response',
  })
  .input(v.object({ name: v.string() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFacesNameDelete = os
  .route({
    method: 'POST',
    path: '/faces/{name}/delete',
    tags: ['Classification'],
    summary: 'Delete face images',
    description:
      '**Access:** Admin role required.\n\nDeletes specific face images for a given face name. The image IDs must belong\n    to the specified face folder. To delete an entire face folder, all image IDs in that\n    folder must be sent. Returns a success message or an error if face recognition is not enabled.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      name: v.string(),
      ids: v.pipe(
        v.array(v.string()),
        v.description('List of image filenames to delete from the face folder'),
      ),
    }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFacesOldNameRename = os
  .route({
    method: 'PUT',
    path: '/faces/{old_name}/rename',
    tags: ['Classification'],
    summary: 'Rename a face name',
    description:
      '**Access:** Admin role required.\n\nRenames a face name in the system. The old name must exist and the new\n    name must be valid. Returns a success message or an error if face recognition is not enabled.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      old_name: v.string(),
      new_name: v.pipe(v.string(), v.description('New name for the face')),
    }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

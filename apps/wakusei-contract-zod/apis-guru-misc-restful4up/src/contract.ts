import { oc } from '@orpc/contract'

export const contract = {
  postApplyYaraRules: oc.route({
    method: 'POST',
    path: '/apply-yara-rules',
    description: 'apply given YARA rules to the given executable. (upto 10 rules)',
    successDescription: 'Yara rules',
  }),
  postEmulationOutput: oc.route({
    method: 'POST',
    path: '/emulation-output',
    description: 'try to get the emulation output after unpacking the file',
    successDescription: 'emulation output after unpacking the file',
  }),
  postGeneratePartialYaraRules: oc.route({
    method: 'POST',
    path: '/generate-partial-yara-rules',
    description:
      'generate partial YARA rules for give executable. (Rule without the condition section)',
    successDescription: 'Yara rules',
  }),
  postUnpack: oc.route({
    method: 'POST',
    path: '/unpack',
    description: 'try to unpack the given file',
    successDescription: 'Ok',
  }),
}

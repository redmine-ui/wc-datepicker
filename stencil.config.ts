import { Config } from '@stencil/core';

export const config: Config = {
  namespace: 'wc-datepicker',
  outputTargets: [
    {
      copy: [
        {
          src: 'themes/*.css',
          dest: '../themes',
          warn: true
        }
      ],
      type: 'dist'
    },
    {
      generateTypeDeclarations: true,
      type: 'dist-custom-elements'
    },
    {
      copy: [
        {
          src: 'themes/*.css',
          dest: 'themes',
          warn: true
        }
      ],
      type: 'www',
      serviceWorker: null
    }
  ]
};

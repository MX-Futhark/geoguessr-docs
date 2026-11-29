BrahmicComparator.scriptTree = {
    script: 'Brahmi',
    children: [
        {
            script: 'Northern',
            children: [
                { script: 'Tibetan' },
                { script: 'Gurmukhi' },
                {
                    script: 'Siddham',
                    children: [
                        {
                            script: 'Nagari',
                            children: [
                                { script: 'Devanagari' },
                                { script: 'Gujarati' },
                            ],
                        },
                        {
                            script: 'Gaudi',
                            children: [
                                { script: 'Bengali-Assamese' },
                                { script: 'Odia' },
                            ]
                        },
                    ],
                },
            ],
        },
        {
            script: 'Southern',
            children: [
                {
                    script: 'Telugu-Kannada',
                    children: [
                        { script: 'Kannada' },
                        { script: 'Telugu' },
                    ],
                },
                {
                    script: 'Pallava',
                    children: [
                        {
                            script: 'Grantha',
                            children: [
                                { script: 'Malayalam' },
                                { script: 'Sinhala' },
                            ],
                        },
                        { script: 'Tamil' },
                        {
                            script: 'Khmer',
                            children: [
                                { script: 'Thai' },
                                { script: 'Lao' },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
};

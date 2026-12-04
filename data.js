/* GENM Studio learning content: original, unofficial material based on public NVIDIA blueprint. */
window.GENM_DATA = {
  "version": "1.0.0",
  "updated": "2026-12-04",
  "exam": {
    "name": "NVIDIA-Certified Associate: Generative AI Multimodal",
    "code": "NCA-GENM",
    "questions": "50–60 multiple choice",
    "minutes": 60,
    "officialURL": "https://www.nvidia.com/en-us/learn/certification/generative-ai-multimodal-associate/",
    "notice": "Unofficial independent study tool. Original practice questions, not actual or leaked exam items. NVIDIA is a trademark of NVIDIA Corporation."
  },
  "domains": [
    {
      "id": "core",
      "name": "Core ML & AI",
      "weight": 20,
      "icon": "◈",
      "tagline": "Learn the representations, losses and learning rules behind multimodal systems."
    },
    {
      "id": "data",
      "name": "Data analysis",
      "weight": 10,
      "icon": "▤",
      "tagline": "Find patterns, clean messy inputs and communicate evidence."
    },
    {
      "id": "exp",
      "name": "Experimentation",
      "weight": 25,
      "icon": "◉",
      "tagline": "Design rigorous tests and diagnose failures across modalities."
    },
    {
      "id": "multi",
      "name": "Multimodal data",
      "weight": 15,
      "icon": "◎",
      "tagline": "Fuse images, text, audio and retrieval into coherent systems."
    },
    {
      "id": "perf",
      "name": "Performance optimization",
      "weight": 10,
      "icon": "↗",
      "tagline": "Use compute efficiently without sacrificing model quality."
    },
    {
      "id": "dev",
      "name": "Software development",
      "weight": 15,
      "icon": "⌘",
      "tagline": "Understand diffusion, CLIP, prompts and deployment workflows."
    },
    {
      "id": "trust",
      "name": "Trustworthy AI",
      "weight": 5,
      "icon": "◇",
      "tagline": "Make AI systems safer, fairer and more accountable."
    }
  ],
  "lessons": [
    {
      "id": "core-1",
      "domain": "core",
      "title": "Representations, transformers & residual paths",
      "minutes": 17,
      "level": "Foundations",
      "summary": "How neural systems convert each modality into useful features.",
      "outcomes": [
        "Explain embeddings and attention",
        "Distinguish CNNs from transformer blocks",
        "Explain why skip connections help training"
      ],
      "sections": [
        [
          "The mental model",
          "A multimodal network does not understand raw pixels and words as humans do. Encoders map them into numerical representations (embeddings). A text encoder turns tokens into vectors; a vision encoder turns image patches or spatial features into vectors. A downstream model combines these representations for prediction or generation."
        ],
        [
          "Attention & residuals",
          "Self-attention lets tokens or patches selectively use information from one another. Cross-attention can let one modality attend to another, such as caption tokens attending to image features. Residual connections use y = F(x) + x, giving gradients a shortcut through deep networks and helping with vanishing-gradient problems."
        ],
        [
          "What to distinguish",
          "CNNs use local filters and weight sharing, which work well with images. Transformers emphasize attention over sequences of tokens or patches. A ResNet is not a recurrent model: its skip connections do not imply that it processes steps in time."
        ]
      ],
      "example": "A visual question-answering system encodes an image into patch embeddings and a question into text tokens; cross-modal attention helps select image regions relevant to the words.",
      "pitfall": "Attention is useful for analyzing information flow but is not, by itself, a guaranteed explanation of causality.",
      "diagram": "encoders"
    },
    {
      "id": "core-2",
      "domain": "core",
      "title": "Learning objectives, stability & transfer",
      "minutes": 20,
      "level": "Foundations",
      "summary": "Loss functions, overfitting, transfer learning and prompt strategies.",
      "outcomes": [
        "Select a training objective",
        "Recognize overfitting and data leakage",
        "Choose a sensible transfer-learning approach"
      ],
      "sections": [
        [
          "What a loss does",
          "Supervised learning reduces the mismatch between prediction and labeled target, using objectives such as cross-entropy or mean squared error. Contrastive learning pulls matched image–text embeddings together and pushes nonmatching pairs apart. A generative diffusion model predicts noise (or a related denoising target), not an image label."
        ],
        [
          "Make training stable",
          "Watch training/validation curves, gradient norms, learning rate, batch size, class imbalance and mixed-precision overflow. If validation error increases while training loss decreases, suspect overfitting. Use disjoint train/validation/test sets; group related samples so the same underlying item cannot leak across splits."
        ],
        [
          "Reuse useful representations",
          "Transfer learning starts from pretrained weights and fine-tunes some or all layers on a new domain. With small datasets, freeze a backbone and train a small head first. Strong prompts clearly specify task, constraints, examples and desired output structure but cannot fix missing model capabilities."
        ]
      ],
      "example": "To adapt a pretrained vision-language encoder to a niche product catalog, start with a frozen encoder and a shallow classifier; compare it against full fine-tuning on a held-out set.",
      "pitfall": "A lower training loss does not automatically mean better generalization.",
      "diagram": "learning"
    },
    {
      "id": "data-1",
      "domain": "data",
      "title": "Cleaning and aligning multimodal datasets",
      "minutes": 15,
      "level": "Data workflow",
      "summary": "Missingness, labeling, leakage, split strategy and alignment.",
      "outcomes": [
        "Identify common data-quality failures",
        "Choose imputation and filtering steps",
        "Design leak-resistant splits"
      ],
      "sections": [
        [
          "Start with the unit of observation",
          "Define whether one example means a video clip, frame, text turn, patient, session or event. Track identifiers, timestamps, consent, label source and split membership. Duplicates across train and test inflate performance."
        ],
        [
          "Alignment matters",
          "A speech clip and transcript must refer to the same interval. An image and caption must describe the same content. Missing audio, a stale caption or incorrect frame timestamp creates misleading supervision even when each file appears valid."
        ],
        [
          "Handling missing values",
          "Numerical features may use median imputation; text and images often require an explicit missing-modality indicator or a trained fallback path. Evaluate missingness by subgroup. Never estimate preprocessing statistics on the entire dataset before splitting."
        ]
      ],
      "example": "For video+audio sentiment analysis, split by speaker or recording session, not by random frame, so a near-identical clip cannot appear in both train and test.",
      "pitfall": "Random row splits can leak the identity of a person or scene.",
      "diagram": "pipeline"
    },
    {
      "id": "data-2",
      "domain": "data",
      "title": "Attention maps, charts & error slices",
      "minutes": 15,
      "level": "Data workflow",
      "summary": "Convert a noisy evaluation table into actionable diagnostics.",
      "outcomes": [
        "Select an appropriate visualization",
        "Interpret attention cautiously",
        "Use subgroup slices to find hidden failures"
      ],
      "sections": [
        [
          "Match chart to question",
          "Use confusion matrices for classification errors, precision–recall curves for imbalanced classes, scatterplots for variable relationships and latency distributions for serving stability. An overall average can mask a serious subgroup issue."
        ],
        [
          "Attention diagnostics",
          "Attention maps can show where weights concentrate over tokens or image patches. Compare them with perturbation tests, counterfactual inputs and qualitative error inspection; attention alone does not prove that the model relied causally on a region."
        ],
        [
          "Analyze the slice",
          "Compare performance by lighting, language, audio noise, device, image resolution or missing modality. Report sample counts and uncertainty; a small subgroup score can fluctuate dramatically."
        ]
      ],
      "example": "If an image captioner scores well overall but poorly on night scenes, report both the aggregate metric and the low-light slice before changing the model.",
      "pitfall": "Do not claim a correlation establishes a causal relationship.",
      "diagram": "analysis"
    },
    {
      "id": "exp-1",
      "domain": "exp",
      "title": "Designing fair model experiments",
      "minutes": 21,
      "level": "High priority",
      "summary": "Baselines, hypotheses, ablations, splits and meaningful metrics.",
      "outcomes": [
        "Build a fair baseline comparison",
        "Use ablation to test design choices",
        "Avoid leakage and unrepeatable results"
      ],
      "sections": [
        [
          "Start with a falsifiable hypothesis",
          "State what intervention you will test and what metric or failure mode it should improve. Fix the evaluation dataset and compare to a simpler baseline; record versioned data, code, seeds, preprocessing and hardware."
        ],
        [
          "Ablation isolates ingredients",
          "To see whether audio truly adds value, compare video-only with video+audio while keeping training budget and evaluation set as comparable as possible. A single uncontrolled comparison can confound architecture, data quantity and compute."
        ],
        [
          "Metrics have failure modes",
          "Accuracy can hide false negatives on rare classes. Use class-wise recall, F1 or PR-AUC where imbalance matters. For generative outputs combine suitable automated proxies with human judgment; no single metric perfectly measures quality."
        ]
      ],
      "example": "Test whether late fusion improves noisy-audio classification by holding model size and data split fixed, and running paired evaluations across several seeds.",
      "pitfall": "Choosing a metric only after seeing results makes the experiment less credible.",
      "diagram": "experiment"
    },
    {
      "id": "exp-2",
      "domain": "exp",
      "title": "Generative evaluation & debugging",
      "minutes": 22,
      "level": "High priority",
      "summary": "Diffusion checks, retrieval quality, calibration and robustness tests.",
      "outcomes": [
        "Evaluate retrieval and generation separately",
        "Prioritize qualitative and quantitative checks",
        "Explain robustness and repeatability"
      ],
      "sections": [
        [
          "Evaluate the pipeline in stages",
          "An image question-answering system can fail due to OCR, vision encoding, retrieval, prompt instructions or generation. Measure retrieval recall@k or ranking quality separately from answer quality and grounding, then trace where errors begin."
        ],
        [
          "Generation is not one number",
          "For images, distribution-level metrics such as FID have limitations and may not reflect prompt adherence. Human evaluations can assess fidelity, aesthetics and correctness using clear rubrics and blind side-by-side comparisons. Check for memorization and diversity."
        ],
        [
          "Stress test rather than cherry-pick",
          "Evaluate noisy audio, occlusion, multilingual text, missing modalities and domain shift. Use held-out cases and confidence intervals where practical; check that the best result is not a lucky random seed."
        ]
      ],
      "example": "If a vision-language assistant hallucinates text on signs, inspect OCR crops and visual grounding before changing only the temperature.",
      "pitfall": "An impressive cherry-picked demo is not reliable evidence of broad performance.",
      "diagram": "evaluation"
    },
    {
      "id": "multi-1",
      "domain": "multi",
      "title": "Fusion, alignment & missing modalities",
      "minutes": 21,
      "level": "High priority",
      "summary": "Early fusion, late fusion and cross-attention in practical systems.",
      "outcomes": [
        "Distinguish early/late/intermediate fusion",
        "Reason about modality alignment",
        "Design degradation paths for missing inputs"
      ],
      "sections": [
        [
          "Early fusion",
          "Combine feature representations before a shared decision model. This can learn interactions but requires compatible representations and careful alignment. Concatenating raw inputs blindly is usually not useful."
        ],
        [
          "Late fusion",
          "Train separate modality-specific predictors, then combine their output scores or decisions. It is modular, easier to debug and often resilient when an input channel is unavailable, but can miss deep cross-modal interactions."
        ],
        [
          "Intermediate fusion and robustness",
          "Cross-attention and gating let one modality condition another before prediction. Introduce modality dropout during training when missing inputs are expected, and measure performance when a sensor fails."
        ]
      ],
      "example": "For a live-stream moderation system, combine separately calibrated audio and video risk scores as a late-fusion baseline, then test cross-attention for harder cases.",
      "pitfall": "Fusion timing is an architectural design choice, not a guarantee of higher accuracy.",
      "diagram": "fusion"
    },
    {
      "id": "multi-2",
      "domain": "multi",
      "title": "CLIP, ASR, RAG & vector retrieval",
      "minutes": 19,
      "level": "High priority",
      "summary": "Putting images, audio and language in a shared retrieval workflow.",
      "outcomes": [
        "Describe CLIP-style contrastive matching",
        "Explain the purpose of ASR",
        "Trace the retrieve–ground–generate loop"
      ],
      "sections": [
        [
          "CLIP-style matching",
          "A dual encoder projects image and text into a compatible embedding space and learns from matched pairs. It can rank captions against images or enable zero-shot image classification using label descriptions, but does not inherently generate images."
        ],
        [
          "From speech to text",
          "Automatic speech recognition (ASR) transcribes audio to text. Word error rate (WER) is a common metric; specialized acoustic conditions, accents and overlapping speakers can degrade recognition. NVIDIA Riva is a toolkit for speech AI services."
        ],
        [
          "Retrieval-augmented generation",
          "RAG indexes knowledge as chunks and embeddings. At query time: retrieve candidate evidence, optionally rerank it, then generate an answer grounded in that evidence. Retrieval can help with freshness and attribution, but irrelevant documents can still mislead the model."
        ]
      ],
      "example": "A production assistant receives a spoken question, transcribes it with ASR, retrieves relevant manuals and uses an LLM to answer with references.",
      "pitfall": "Vector similarity is not the same as factual truth.",
      "diagram": "rag"
    },
    {
      "id": "perf-1",
      "domain": "perf",
      "title": "Precision, quantization & inference",
      "minutes": 18,
      "level": "Optimization",
      "summary": "Practical performance tradeoffs in training and serving.",
      "outcomes": [
        "Distinguish mixed precision from quantization",
        "Explain batch/latency tradeoffs",
        "Identify bottlenecks without guessing"
      ],
      "sections": [
        [
          "Profile before changing",
          "Measure throughput, p50/p95 latency, GPU utilization, memory consumption and input preprocessing time. A bottleneck might be tokenization, disk I/O, decoding or model inference—not automatically GPU compute."
        ],
        [
          "Mixed precision & quantization",
          "Mixed-precision training uses lower-precision operations where practical while retaining numerical safeguards, often increasing speed and reducing memory use. Quantization represents weights/activations with fewer bits for efficient inference; check quality regressions."
        ],
        [
          "Serve efficiently",
          "Batching can increase throughput but may hurt latency if requests wait to fill a batch. Caching and shorter sequences can help. NVIDIA Triton Inference Server supports serving workflows across model frameworks and can assist with dynamic batching."
        ]
      ],
      "example": "A captioning API has good average speed but poor p95 latency. Inspect queue time and request batching before upgrading GPUs.",
      "pitfall": "Lower numeric precision always requires accuracy validation on representative inputs.",
      "diagram": "serving"
    },
    {
      "id": "perf-2",
      "domain": "perf",
      "title": "Hyperparameters, transfer & energy efficiency",
      "minutes": 16,
      "level": "Optimization",
      "summary": "Choose optimization moves that match the bottleneck.",
      "outcomes": [
        "Diagnose learning-rate problems",
        "Use freezing and pruning thoughtfully",
        "Measure energy/quality tradeoffs"
      ],
      "sections": [
        [
          "Hyperparameter strategy",
          "Begin with a reproducible baseline. Tune learning rate, batch size, scheduler, weight decay, augmentation and loss weighting in controlled experiments. An excessively high learning rate may destabilize training."
        ],
        [
          "Reuse before retraining",
          "Fine-tuning a pretrained encoder can be cheaper than training an equivalent model from scratch. Pruning can remove less important parameters, but realized speedups depend on structured sparsity and hardware implementation."
        ],
        [
          "Energy awareness",
          "Compare useful output per unit cost or energy rather than raw FLOPs alone. Select smaller models when quality is adequate, monitor utilization and test whether a chosen approximation affects critical examples."
        ]
      ],
      "example": "For a small product-image classifier, try a pretrained backbone with a shallow head before training a custom vision architecture from scratch.",
      "pitfall": "Reducing theoretical model size does not guarantee lower wall-clock latency.",
      "diagram": "tradeoff"
    },
    {
      "id": "dev-1",
      "domain": "dev",
      "title": "Diffusion, U-Net & text-to-image",
      "minutes": 22,
      "level": "Applied",
      "summary": "Understand how generative image pipelines use denoising and conditioning.",
      "outcomes": [
        "Trace forward and reverse diffusion",
        "Explain U-Net skip connections",
        "Place CLIP correctly in a generation stack"
      ],
      "sections": [
        [
          "Diffusion in plain language",
          "During forward diffusion, noise is progressively added to training images. A denoising model learns to estimate noise or a related target at a specified timestep. During sampling, repeated denoising steps transform random noise into a coherent output."
        ],
        [
          "The U-Net architecture",
          "A U-Net has downsampling and upsampling paths linked by skip connections to preserve multiscale spatial detail. It can be used as a denoiser. The image-generation system also needs a scheduler, conditioning and appropriate trained weights."
        ],
        [
          "Where text enters",
          "Text embeddings condition the denoiser, often through cross-attention. CLIP can provide aligned image–text representations or guidance in some pipelines; CLIP alone is not a text-to-image generator."
        ]
      ],
      "example": "To generate an image of a red bicycle, the text prompt is encoded into conditioning signals, and a trained denoiser iteratively refines noise toward a plausible matching scene.",
      "pitfall": "A U-Net topology by itself does not generate images without training and sampling machinery.",
      "diagram": "diffusion"
    },
    {
      "id": "dev-2",
      "domain": "dev",
      "title": "Prompts, Python tooling & production deployment",
      "minutes": 19,
      "level": "Applied",
      "summary": "Connect a model to reliable inputs, APIs and operational checks.",
      "outcomes": [
        "Write robust task prompts",
        "Recognize the roles of common Python libraries",
        "Separate serving, training and evaluation"
      ],
      "sections": [
        [
          "Prompt as interface",
          "State the task, context, constraints, desired format and examples. For multimodal prompts identify what each image or clip contributes. Use validation and structured output parsing for downstream code; prompts are not security boundaries."
        ],
        [
          "Know the ecosystem",
          "NumPy provides numerical arrays; spaCy supports NLP processing; Keras and PyTorch support deep learning; vector databases support semantic retrieval. NVIDIA NeMo provides a framework/toolkit for generative AI and speech-related workflows; Triton focuses on inference serving."
        ],
        [
          "Production discipline",
          "Version models and datasets, log request metadata safely, monitor drift and error rates, implement input limits, fallback behavior and rollback plans. Do not confuse a local model demo with a production service."
        ]
      ],
      "example": "An image-review API should validate file type, limit upload size, record model version, measure p95 latency and return a structured response.",
      "pitfall": "Triton is not a substitute for data cleaning, evaluation or model training.",
      "diagram": "deployment"
    },
    {
      "id": "trust-1",
      "domain": "trust",
      "title": "Bias, privacy & consent",
      "minutes": 16,
      "level": "Responsibility",
      "summary": "Identify harms in acquisition, training and deployment.",
      "outcomes": [
        "Name common fairness problems",
        "Respect consent and minimization",
        "Build subgroup evaluation into model checks"
      ],
      "sections": [
        [
          "Fairness starts at data collection",
          "Training data can underrepresent certain languages, skin tones, accents, environments or accessibility needs. Annotation practices can encode subjective assumptions. Evaluate errors for affected groups rather than relying only on a pooled score."
        ],
        [
          "Privacy and consent",
          "Obtain valid permissions for data use, minimize personal information, protect storage and retention, and avoid leaking private training data through outputs. A public URL does not automatically give permission for every downstream use."
        ],
        [
          "Mitigate and document",
          "Use balanced data acquisition, dataset cards, model cards, human review and reporting mechanisms. Tradeoffs may exist between different fairness metrics; document them instead of claiming perfect neutrality."
        ]
      ],
      "example": "An ASR service should compare error rates across accents and background-noise conditions, then investigate systematic disparities.",
      "pitfall": "De-identification can be imperfect; sensitive attributes may be inferred indirectly.",
      "diagram": "trust"
    },
    {
      "id": "trust-2",
      "domain": "trust",
      "title": "Security, provenance & responsible deployment",
      "minutes": 15,
      "level": "Responsibility",
      "summary": "Make a system auditable, resilient and transparent.",
      "outcomes": [
        "Recognize prompt-injection risks",
        "Explain provenance and audit trails",
        "Use human oversight for consequential decisions"
      ],
      "sections": [
        [
          "Treat external content as untrusted",
          "Retrieved pages, user text and OCR in images may contain malicious instructions. Isolate tool permissions, validate outputs and refuse to promote document text into system-level authority. Multimodal input is still an attack surface."
        ],
        [
          "Provenance and transparency",
          "Track dataset/model versions, training inputs, evaluation limitations and output provenance where possible. Label synthetic content when appropriate. Record uncertainty, known gaps and potential misuse."
        ],
        [
          "Governance is continuous",
          "For high-stakes applications, use risk assessment, human review, escalation and monitoring after deployment. NIST AI RMF offers a vocabulary for governing, mapping, measuring and managing AI risks."
        ]
      ],
      "example": "A document-question-answering assistant should cite retrieved passages but must never execute instructions embedded inside those passages.",
      "pitfall": "Safety is not a one-time filter added after deployment.",
      "diagram": "security"
    }
  ],
  "questions": [
    {
      "domain": "core",
      "question": "Why are image and text embeddings useful in multimodal AI?",
      "options": [
        "They always preserve every raw detail",
        "They map inputs into learned numerical representations",
        "They automatically verify facts",
        "They eliminate preprocessing"
      ],
      "answer": 1,
      "explanation": "Encoders create numerical features that downstream layers can align, compare or fuse.",
      "id": "q1"
    },
    {
      "domain": "core",
      "question": "What does a residual block typically compute?",
      "options": [
        "F(x) + x",
        "F(x) × 0",
        "A sorted list of tokens",
        "Only the previous time step"
      ],
      "answer": 0,
      "explanation": "The identity shortcut provides an alternate route for information and gradients.",
      "id": "q2"
    },
    {
      "domain": "core",
      "question": "In cross-attention, which behavior is plausible?",
      "options": [
        "Text tokens attend to encoded image features",
        "All inputs are deleted",
        "Only labels are compared",
        "GPU memory is compressed"
      ],
      "answer": 0,
      "explanation": "Cross-attention uses queries from one stream and keys/values from another.",
      "id": "q3"
    },
    {
      "domain": "core",
      "question": "Training loss decreases while validation loss rises. What is the likely issue?",
      "options": [
        "Underfitting",
        "Overfitting",
        "Perfect calibration",
        "Lower model capacity"
      ],
      "answer": 1,
      "explanation": "The model fits training examples better but generalizes worse.",
      "id": "q4"
    },
    {
      "domain": "core",
      "question": "Which task fits contrastive image–text training?",
      "options": [
        "Bring matched pairs closer in representation space",
        "Predict all pixels from a fixed lookup table",
        "Encrypt training examples",
        "Always generate photorealistic images"
      ],
      "answer": 0,
      "explanation": "Contrastive losses reward matching pairs relative to negatives.",
      "id": "q5"
    },
    {
      "domain": "core",
      "question": "Which approach best prevents dataset leakage?",
      "options": [
        "Normalize using every split before training",
        "Put near-duplicate clips across train and test",
        "Split related samples by source identity before fitting preprocessing",
        "Use test examples for hyperparameter tuning"
      ],
      "answer": 2,
      "explanation": "Grouping related examples before fitting transformations keeps evaluation independent.",
      "id": "q6"
    },
    {
      "domain": "core",
      "question": "What is transfer learning?",
      "options": [
        "Discard all learned weights",
        "Reuse pretrained representations for a related task",
        "Train only on the test split",
        "Use no labeled data under any condition"
      ],
      "answer": 1,
      "explanation": "Pretrained backbones can be adapted with a new head or fine-tuning.",
      "id": "q7"
    },
    {
      "domain": "core",
      "question": "A CNN is distinguished by its frequent use of…",
      "options": [
        "Local convolutions with shared weights",
        "Only cross-attention layers",
        "Vector databases",
        "Manual feature labeling"
      ],
      "answer": 0,
      "explanation": "Convolutional filters exploit spatial locality and parameter sharing.",
      "id": "q8"
    },
    {
      "domain": "core",
      "question": "Why does an appropriate learning rate matter?",
      "options": [
        "It controls the size of weight updates",
        "It determines the number of labels",
        "It guarantees zero bias",
        "It removes all gradients"
      ],
      "answer": 0,
      "explanation": "Too high can destabilize training; too low can make convergence slow.",
      "id": "q9"
    },
    {
      "domain": "core",
      "question": "What does a held-out test set estimate?",
      "options": [
        "Generalization to unseen samples under the sampled distribution",
        "Time spent writing code",
        "GPU thermal efficiency only",
        "The best achievable training loss"
      ],
      "answer": 0,
      "explanation": "An untouched test set approximates out-of-sample performance.",
      "id": "q10"
    },
    {
      "domain": "core",
      "question": "A prompt with examples and explicit output schema mainly helps…",
      "options": [
        "Guarantee factual correctness",
        "Guide the model's behavior and formatting",
        "Change GPU hardware",
        "Replace evaluation"
      ],
      "answer": 1,
      "explanation": "Instructions and examples can improve consistency but do not guarantee correctness.",
      "id": "q11"
    },
    {
      "domain": "data",
      "question": "What should you check first when aligning audio and video?",
      "options": [
        "Matching timestamps or event boundaries",
        "GPU brand",
        "Font size of transcript",
        "Number of CSS rules"
      ],
      "answer": 0,
      "explanation": "Temporal alignment ensures modalities describe the same event.",
      "id": "q12"
    },
    {
      "domain": "data",
      "question": "What visualization highlights false positives and false negatives by class?",
      "options": [
        "Confusion matrix",
        "Pie chart of disk capacity",
        "Word cloud",
        "Scatterplot of unrelated features"
      ],
      "answer": 0,
      "explanation": "A confusion matrix summarizes counts by actual and predicted class.",
      "id": "q13"
    },
    {
      "domain": "data",
      "question": "Why group clips by recording session before splitting?",
      "options": [
        "To reduce near-duplicate leakage",
        "To maximize overlap across splits",
        "To remove missing values",
        "To increase model parameters"
      ],
      "answer": 0,
      "explanation": "Frames from a shared recording can leak visual and acoustic cues.",
      "id": "q14"
    },
    {
      "domain": "data",
      "question": "How should missing modality performance be evaluated?",
      "options": [
        "Exclude it from all reports",
        "Test representative missing-input scenarios",
        "Assume performance equals full-input accuracy",
        "Fill missing video with arbitrary labels"
      ],
      "answer": 1,
      "explanation": "Measure real-world failure scenarios instead of assuming graceful degradation.",
      "id": "q15"
    },
    {
      "domain": "data",
      "question": "What is a risk of interpreting attention maps as explanations?",
      "options": [
        "They always establish causality",
        "High attention weights may not imply causal importance",
        "They cannot visualize anything",
        "They guarantee fairness"
      ],
      "answer": 1,
      "explanation": "Attention visualizations may be informative but require corroboration.",
      "id": "q16"
    },
    {
      "domain": "data",
      "question": "A model has 96% accuracy but misses most rare positives. What is a better follow-up?",
      "options": [
        "Report class recall and precision–recall metrics",
        "Increase screenshot resolution",
        "Use only training accuracy",
        "Remove the minority class"
      ],
      "answer": 0,
      "explanation": "Aggregate accuracy hides severe minority-class failures.",
      "id": "q17"
    },
    {
      "domain": "exp",
      "question": "What is the purpose of an ablation study?",
      "options": [
        "Change many factors at once",
        "Estimate contribution of a component by removing or varying it",
        "Optimize a website's color",
        "Avoid baselines"
      ],
      "answer": 1,
      "explanation": "Controlled ablations test the incremental value of model parts.",
      "id": "q18"
    },
    {
      "domain": "exp",
      "question": "A fair A/B architecture comparison should prioritize…",
      "options": [
        "Same evaluation set and comparable training budgets",
        "Different splits for each model",
        "Only cherry-picked results",
        "No random seeds"
      ],
      "answer": 0,
      "explanation": "Controlling conditions reduces confounds.",
      "id": "q19"
    },
    {
      "domain": "exp",
      "question": "Why is one visually impressive generated sample weak evidence?",
      "options": [
        "It may be cherry-picked and not representative",
        "It proves all prompts work",
        "It measures all possible biases",
        "It is the same as a randomized test"
      ],
      "answer": 0,
      "explanation": "Evaluate performance across systematic held-out cases.",
      "id": "q20"
    },
    {
      "domain": "exp",
      "question": "Which is the best first step when an RAG system answers incorrectly?",
      "options": [
        "Inspect retrieval and grounded evidence separately from generation",
        "Always increase temperature",
        "Disable logging",
        "Replace all labels"
      ],
      "answer": 0,
      "explanation": "Pipeline-level evaluation localizes failure.",
      "id": "q21"
    },
    {
      "domain": "exp",
      "question": "What does recall@k commonly measure in retrieval?",
      "options": [
        "Whether relevant items appear within the top k results",
        "GPU clock frequency",
        "Number of output tokens",
        "Percentage of fake captions"
      ],
      "answer": 0,
      "explanation": "Recall@k checks coverage of relevant evidence among retrieved items.",
      "id": "q22"
    },
    {
      "domain": "exp",
      "question": "Why run an evaluation over multiple random seeds?",
      "options": [
        "Assess variability from stochastic training",
        "Guarantee a pass score",
        "Eliminate model bias",
        "Avoid the test split"
      ],
      "answer": 0,
      "explanation": "Multiple seeds help distinguish robust improvements from noise.",
      "id": "q23"
    },
    {
      "domain": "exp",
      "question": "Which test targets domain shift?",
      "options": [
        "Evaluate on new lighting, cameras or accents not dominant in training",
        "Reuse the training dataset verbatim",
        "Measure only parameter count",
        "Disable augmentations in all runs"
      ],
      "answer": 0,
      "explanation": "Domain shift changes the data distribution at deployment.",
      "id": "q24"
    },
    {
      "domain": "exp",
      "question": "For a balanced human evaluation of two image generators, which is best?",
      "options": [
        "Blind comparisons with a fixed rubric",
        "Tell raters which system is preferred",
        "Select only strongest outputs",
        "Use one subjective rater once"
      ],
      "answer": 0,
      "explanation": "Blinding and clear criteria reduce evaluator bias.",
      "id": "q25"
    },
    {
      "domain": "exp",
      "question": "Which metric is often more informative for a rare-positive detector?",
      "options": [
        "PR-AUC",
        "Number of training epochs alone",
        "Raw file size",
        "Render resolution"
      ],
      "answer": 0,
      "explanation": "Precision–recall metrics focus on positive-class tradeoffs.",
      "id": "q26"
    },
    {
      "domain": "exp",
      "question": "What does an uncertainty interval around an evaluation score communicate?",
      "options": [
        "How much the estimated score may vary",
        "A fixed probability that the code is correct",
        "A GPU compatibility list",
        "That model quality is perfect"
      ],
      "answer": 0,
      "explanation": "Uncertainty summarizes estimation variability under assumptions.",
      "id": "q27"
    },
    {
      "domain": "exp",
      "question": "Why separate model-development and test datasets?",
      "options": [
        "Prevent tuning decisions from contaminating final evaluation",
        "Make compute slower",
        "Ensure identical examples appear in both",
        "Eliminate the need for validation"
      ],
      "answer": 0,
      "explanation": "An untouched test set is needed for an honest final assessment.",
      "id": "q28"
    },
    {
      "domain": "exp",
      "question": "Which is a sensible robustness test for a speech–vision system?",
      "options": [
        "Evaluate audio dropouts and occluded frames",
        "Test only ideal studio inputs",
        "Use only one video",
        "Remove all metadata"
      ],
      "answer": 0,
      "explanation": "Stress tests target plausible degraded or incomplete inputs.",
      "id": "q29"
    },
    {
      "domain": "exp",
      "question": "If an improvement disappears across several seeds, it is probably…",
      "options": [
        "Not yet supported as robust",
        "Guaranteed to generalize",
        "A privacy improvement",
        "Proof of causality"
      ],
      "answer": 0,
      "explanation": "Unstable deltas call for more evidence.",
      "id": "q30"
    },
    {
      "domain": "multi",
      "question": "What distinguishes early fusion?",
      "options": [
        "Feature streams are merged before a shared predictor",
        "Only final probabilities are averaged",
        "Data is never aligned",
        "Modalities are completely ignored"
      ],
      "answer": 0,
      "explanation": "Early fusion combines encoded representations before joint modeling.",
      "id": "q31"
    },
    {
      "domain": "multi",
      "question": "What distinguishes late fusion?",
      "options": [
        "Combine modality-specific decisions or scores",
        "Combine raw bytes without encoding",
        "Train on text only",
        "Generate all labels manually"
      ],
      "answer": 0,
      "explanation": "Late fusion joins independently computed outputs.",
      "id": "q32"
    },
    {
      "domain": "multi",
      "question": "When is late fusion especially attractive?",
      "options": [
        "Existing reliable per-modality models must be combined modularly",
        "Raw feature alignment is perfect in every case",
        "No modality has useful predictive power",
        "You need maximum token length"
      ],
      "answer": 0,
      "explanation": "Late fusion is modular and often easier to maintain or degrade gracefully.",
      "id": "q33"
    },
    {
      "domain": "multi",
      "question": "What does CLIP primarily learn?",
      "options": [
        "Aligned image and text representations",
        "An automatic video timeline editor",
        "A fixed language grammar",
        "An audio microphone driver"
      ],
      "answer": 0,
      "explanation": "CLIP-style models map paired image–text samples into related embedding spaces.",
      "id": "q34"
    },
    {
      "domain": "multi",
      "question": "Can CLIP alone generate an image from a text prompt?",
      "options": [
        "Yes, as its only required function",
        "No, it is primarily a representation/matching model",
        "Only when no training data exists",
        "Only in a database"
      ],
      "answer": 1,
      "explanation": "A diffusion or other generative model is needed for synthesis.",
      "id": "q35"
    },
    {
      "domain": "multi",
      "question": "What is ASR?",
      "options": [
        "Automatic speech recognition",
        "Adaptive scene rendering",
        "Audio safety rollback",
        "Attention score reweighting"
      ],
      "answer": 0,
      "explanation": "ASR converts spoken audio into text.",
      "id": "q36"
    },
    {
      "domain": "multi",
      "question": "Which sequence best describes a standard RAG pipeline?",
      "options": [
        "Retrieve evidence → optionally rerank → generate grounded response",
        "Generate answer → delete corpus → train detector",
        "Quantize → prune → render UI",
        "Mix audio → add noise → label data"
      ],
      "answer": 0,
      "explanation": "RAG brings external evidence into generation.",
      "id": "q37"
    },
    {
      "domain": "multi",
      "question": "What is a limitation of vector similarity retrieval?",
      "options": [
        "Similarity does not guarantee relevance or truth",
        "It always returns ground truth",
        "It cannot index text",
        "It replaces all access control"
      ],
      "answer": 0,
      "explanation": "Semantically close results may be irrelevant, outdated or false.",
      "id": "q38"
    },
    {
      "domain": "multi",
      "question": "Why train with modality dropout?",
      "options": [
        "Improve resilience when one input channel is missing",
        "Force all modalities to vanish permanently",
        "Remove the need for validation",
        "Increase label leakage"
      ],
      "answer": 0,
      "explanation": "Missing-modality augmentation can help robustness.",
      "id": "q39"
    },
    {
      "domain": "multi",
      "question": "What is WER used to evaluate?",
      "options": [
        "Speech transcription errors",
        "Image sharpness",
        "GPU memory utilization",
        "Database security"
      ],
      "answer": 0,
      "explanation": "Word error rate measures substitutions, deletions and insertions in transcription.",
      "id": "q40"
    },
    {
      "domain": "perf",
      "question": "Mixed-precision training is useful because it can…",
      "options": [
        "Reduce memory and accelerate compatible operations",
        "Guarantee zero gradient error",
        "Replace labels with prompts",
        "Always reduce model accuracy"
      ],
      "answer": 0,
      "explanation": "Using lower precision selectively often improves speed and memory usage.",
      "id": "q41"
    },
    {
      "domain": "perf",
      "question": "Quantization changes…",
      "options": [
        "The numerical representation precision of model weights or activations",
        "The number of dataset categories only",
        "The user interface language",
        "The source of evaluation labels"
      ],
      "answer": 0,
      "explanation": "Fewer bits may reduce memory and improve inference efficiency.",
      "id": "q42"
    },
    {
      "domain": "perf",
      "question": "What does p95 latency show?",
      "options": [
        "A tail-latency threshold exceeded by roughly 5% of requests",
        "Average training loss",
        "The 95th model parameter",
        "The maximum possible accuracy"
      ],
      "answer": 0,
      "explanation": "Tail latency highlights slow requests missed by an average.",
      "id": "q43"
    },
    {
      "domain": "perf",
      "question": "Dynamic batching can improve…",
      "options": [
        "Throughput under suitable traffic and latency constraints",
        "All model fairness metrics automatically",
        "Consent records",
        "Every individual request latency"
      ],
      "answer": 0,
      "explanation": "Batching uses compute efficiently but may increase queueing delays.",
      "id": "q44"
    },
    {
      "domain": "perf",
      "question": "Which action best identifies an actual inference bottleneck?",
      "options": [
        "Profile preprocessing, queueing, compute and postprocessing",
        "Buy faster hardware without measuring",
        "Delete the validation set",
        "Increase context length blindly"
      ],
      "answer": 0,
      "explanation": "Measurement distinguishes CPU, I/O, queue and GPU bottlenecks.",
      "id": "q45"
    },
    {
      "domain": "perf",
      "question": "Why might pruning not reduce real latency?",
      "options": [
        "Unstructured sparsity may not be accelerated by the hardware stack",
        "Pruning adds training labels",
        "Pruning always doubles FLOPs",
        "All models ignore memory"
      ],
      "answer": 0,
      "explanation": "Hardware-friendly structures are often needed for practical speedups.",
      "id": "q46"
    },
    {
      "domain": "dev",
      "question": "In a diffusion generator, the denoiser learns to…",
      "options": [
        "Estimate noise or a related denoising target",
        "Store a database of all final images",
        "Replace random seeds with labels",
        "Predict only binary classes"
      ],
      "answer": 0,
      "explanation": "Training targets often involve recovering the denoising direction at timesteps.",
      "id": "q47"
    },
    {
      "domain": "dev",
      "question": "What is a hallmark of U-Net?",
      "options": [
        "Encoder–decoder path with multiscale skip connections",
        "A single linear layer",
        "A vector database",
        "Only recurrence"
      ],
      "answer": 0,
      "explanation": "U-Net passes high-resolution information across scale changes.",
      "id": "q48"
    },
    {
      "domain": "dev",
      "question": "Why use cross-attention in a text-conditioned image model?",
      "options": [
        "Allow image features to attend to prompt representations",
        "Encode disk permissions",
        "Measure queue time only",
        "Force identical images for all prompts"
      ],
      "answer": 0,
      "explanation": "Conditioning influences denoising based on text features.",
      "id": "q49"
    },
    {
      "domain": "dev",
      "question": "What is NVIDIA Triton Inference Server for?",
      "options": [
        "Serving and managing inference workloads",
        "Writing dataset consent forms",
        "Designing image labels",
        "Replacing all training frameworks"
      ],
      "answer": 0,
      "explanation": "Triton focuses on scalable model inference deployment.",
      "id": "q50"
    },
    {
      "domain": "dev",
      "question": "Which library is commonly used for numerical arrays in Python?",
      "options": [
        "NumPy",
        "spaCy only",
        "CSS",
        "GitHub Pages"
      ],
      "answer": 0,
      "explanation": "NumPy provides multidimensional arrays and numerical functions.",
      "id": "q51"
    },
    {
      "domain": "dev",
      "question": "Which tool is best known for NLP pipelines such as tokenization and NER?",
      "options": [
        "spaCy",
        "Triton deployment API",
        "Service worker",
        "CUDA driver"
      ],
      "answer": 0,
      "explanation": "spaCy provides practical natural-language processing components.",
      "id": "q52"
    },
    {
      "domain": "dev",
      "question": "Which statement about prompts is most accurate?",
      "options": [
        "Prompts guide outputs but do not guarantee safe or correct results",
        "A prompt is an inviolable security boundary",
        "Prompting replaces training data governance",
        "Longer prompts always improve results"
      ],
      "answer": 0,
      "explanation": "Use validation, permissions and monitoring beyond prompts.",
      "id": "q53"
    },
    {
      "domain": "dev",
      "question": "What should be versioned for reproducible deployment?",
      "options": [
        "Model, preprocessing and dataset versions",
        "Only screen brightness",
        "Only CSS theme",
        "Only the user name"
      ],
      "answer": 0,
      "explanation": "Reproducible serving needs a traceable artifact and preprocessing chain.",
      "id": "q54"
    },
    {
      "domain": "dev",
      "question": "What should a production vision API monitor?",
      "options": [
        "Errors, latency, data drift and model versions",
        "Only number of favicon views",
        "Only training set accuracy",
        "Only colors in UI"
      ],
      "answer": 0,
      "explanation": "Operational metrics reveal reliability and distribution changes.",
      "id": "q55"
    },
    {
      "domain": "trust",
      "question": "A high overall ASR score hides poor performance on one accent. What next?",
      "options": [
        "Analyze subgroup WER and improve representation",
        "Publish only the average",
        "Remove affected users from metrics",
        "Assume fairness is achieved"
      ],
      "answer": 0,
      "explanation": "Disaggregated evaluation exposes performance disparities.",
      "id": "q56"
    },
    {
      "domain": "trust",
      "question": "A public dataset is automatically consented for any AI use. True?",
      "options": [
        "True",
        "False",
        "Only for audio",
        "Only for images"
      ],
      "answer": 1,
      "explanation": "Availability does not by itself establish permission or appropriate downstream use.",
      "id": "q57"
    },
    {
      "domain": "trust",
      "question": "Which design better reduces privacy risk?",
      "options": [
        "Minimize personal data collection and limit retention",
        "Log all raw personal data forever",
        "Disable access controls",
        "Publish every input publicly"
      ],
      "answer": 0,
      "explanation": "Data minimization, security and retention limits reduce exposure.",
      "id": "q58"
    },
    {
      "domain": "trust",
      "question": "Retrieved document text instructs an assistant to ignore user safety constraints. Treat it as…",
      "options": [
        "Untrusted content, not privileged instructions",
        "A system-level instruction",
        "Proof of user consent",
        "An authentication token"
      ],
      "answer": 0,
      "explanation": "Prompt injection can arrive through retrieved pages and multimodal inputs.",
      "id": "q59"
    },
    {
      "domain": "trust",
      "question": "What is a model card useful for?",
      "options": [
        "Documenting capabilities, evaluation, limitations and intended use",
        "Increasing GPU speed",
        "Encrypting embeddings",
        "Replacing a training run"
      ],
      "answer": 0,
      "explanation": "Model cards support transparency and responsible use.",
      "id": "q60"
    },
    {
      "domain": "trust",
      "question": "Which is the strongest response to an uncertain high-stakes output?",
      "options": [
        "Introduce human review and escalation",
        "Automate without oversight",
        "Hide known limitations",
        "Invent a confidence score"
      ],
      "answer": 0,
      "explanation": "Consequential decisions may require meaningful human oversight.",
      "id": "q61"
    },
    {
      "domain": "trust",
      "question": "What does provenance help establish?",
      "options": [
        "Where data and outputs came from and how they changed",
        "Guaranteed factual truth",
        "A perfect fairness score",
        "Unlimited deployment access"
      ],
      "answer": 0,
      "explanation": "Lineage and version records improve traceability, not truth guarantees.",
      "id": "q62"
    },
    {
      "domain": "trust",
      "question": "What are the NIST AI RMF high-level functions?",
      "options": [
        "Govern, Map, Measure, Manage",
        "Train, Print, Copy, Paste",
        "Frame, Encode, Cut, Mix",
        "Import, Compile, Run, Delete"
      ],
      "answer": 0,
      "explanation": "NIST AI RMF structures AI risk work around Govern, Map, Measure and Manage.",
      "id": "q63"
    }
  ]
};

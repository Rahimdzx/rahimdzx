# Rabah Mouissat

**PhD Researcher in Embodied AI & Multi-Agent Systems · ML Engineer**

My research spans Embodied AI and Multi-Agent Systems. I'm interested in how agents perceive their surroundings, act, and coordinate. My engineering work focuses on computer vision and model deployment, including visual defect detection on a production line with YOLOv8 and ResNet and deployment with FastAPI and Docker.

[LinkedIn](https://www.linkedin.com/in/mouissatrahim/) · [Habr Career](https://career.habr.com/mouissat) · [Hugging Face](https://huggingface.co/rahimdzx)

## Featured experiment: Multi-agent task allocation

Can a shared reservation table reduce duplicated effort? In **100 matched simulations**, three agents with shared task reservations used **26.2% fewer moves on average** than independent nearest-goal agents (47.39 vs. 64.23). Both policies finished every layout; coordination was more efficient in 92 of 100 runs.

[Experiment, methods and source](https://github.com/Rahimdzx/rahimdzx/tree/main/projects/multi-agent-task-allocation) · [Watch the side-by-side replay](https://github.com/Rahimdzx/rahimdzx/blob/main/projects/multi-agent-task-allocation/replay.svg)

## Featured demo: Tracking a table tennis ball

<a href="https://github.com/Rahimdzx/table-tennis-ball-detection">
  <img src="https://raw.githubusercontent.com/Rahimdzx/table-tennis-ball-detection/master/media/demo.gif" width="560" alt="Annotated table tennis footage showing ball detections and a score overlay">
</a>

YOLOv8 detects the ball frame by frame. The tracker uses those detections to follow its trajectory and annotate events such as bounces and net hits. On the project's validation set, the ball detector reported **0.902 mAP@50** and **0.467 mAP@50–95**.

[Source code](https://github.com/Rahimdzx/table-tennis-ball-detection) · [Evaluation details](https://github.com/Rahimdzx/table-tennis-ball-detection#model-performance-metrics)

## Selected projects

- **[AraCode-7B](https://huggingface.co/rahimdzx/AraCode-7B-Full)**: Open-weight language model for generating and explaining code in Arabic. [Model card and weights](https://huggingface.co/rahimdzx/AraCode-7B-Full) · [Hosted inference via Featherless](https://featherless.ai/models/rahimdzx/AraCode-7B-Full)
- **[py2edg](https://github.com/Rahimdzx/py2edg)**: Python package for exporting PyTorch vision models to ONNX. [Source and usage](https://github.com/Rahimdzx/py2edg) · [PyPI package](https://pypi.org/project/py2edg/)
- **[U-Net Segmentation API](https://github.com/Rahimdzx/unet-segmentation-api)**: Research prototype serving dental X-ray segmentation through FastAPI and ONNX Runtime. [Example mask and setup](https://github.com/Rahimdzx/unet-segmentation-api#u-net-segmentation-api)

## Selected research

**[Robust EEG Signal Prediction via Advanced Deep Learning and Ensemble Strategies](https://icmusted.com/documents/ICMUSTED_2024_Proceedings_Book.pdf#page=385)** · ICMUSTED 2024  
I'm the first author of this study on EEG classification. As a team, we evaluated deep-learning models, including a 1D ResNet with GRU layers, and combined their predictions in an ensemble.

## Embodied AI in practice: Push-T

[![Push-T schematic: observe the block, move the pusher, then measure overlap with the target](assets/pusht-explainer.svg)](https://github.com/huggingface/gym-pusht)

**External benchmark, shown here to illustrate my research area.** In Push-T, a simulated robot uses visual observations to move a T-shaped block into a target region. Unlike object detection alone, this task tests what the policy does with what it sees. One question the benchmark makes concrete: how does the success rate change when the block is partially hidden from the camera?

[Simulation: Hugging Face gym-pusht](https://github.com/huggingface/gym-pusht) · [LeRobot policy and evaluation](https://huggingface.co/lerobot/diffusion_pusht) · [Original Diffusion Policy project by Chi et al.](https://diffusion-policy.cs.columbia.edu/)

## Technical skills

- **Machine learning & computer vision:** Python, PyTorch, OpenCV, YOLOv8, ResNet, U-Net, ONNX, ONNX Runtime
- **Robotics & industrial automation:** C++, ROS 2, ArduPilot, FANUC, KUKA, PLC, SCADA
- **LLM applications & workflow automation:** LangGraph, retrieval-augmented generation (RAG), n8n
- **Backend, web & data:** FastAPI, SQL, PostgreSQL, JavaScript, HTML, CSS
- **Deployment & development:** Docker, Linux, Git, CI/CD, Kubernetes, AWS

**Open to roles in ML engineering and applied R&D across computer vision, robotics, and multi-agent systems.** [Connect on LinkedIn](https://www.linkedin.com/in/mouissatrahim/)

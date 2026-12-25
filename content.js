const {profile, memories} = personal;
const github = "https://github.com/starsky72638-pixel/";
const projects = [
  {
    repo: "test-agent-platform",
    site: "http://43.142.75.9:8088/ui/",
    name: "AgentLab · 智能体评测工作台",
    category: "AI 应用",
    tech: "Python · FastAPI · Vue 3 · SQLAlchemy",
    summary:
      "把相同任务交给不同版本的智能体，比较表现，再将经过审核的对话整理成可追溯的微调数据。",
    features: [
      [
        "接入与对比",
        "通过 HTTP 接口、Python 客户端或离线对话文件接入。复用同一批任务，分别展示改善、退步和不能直接比较的记录。",
      ],
      [
        "从轨迹到样本",
        "检查消息顺序、工具参数和返回记录。修正答案时保留原回答，支持导出对话、工具调用和偏好对比数据。",
      ],
      [
        "数据边界",
        "模板组合、种子扩写和教师模型负责生成候选内容。人工审核和使用授权通过后才可发版，测试集独立保留。工作台负责准备数据，不执行微调。",
      ],
    ],
  },
  {
    repo: "smart_hospital",
    site: "http://43.142.75.9:8080/",
    name: "智慧医院 · 多智能体分诊",
    category: "AI 应用",
    tech: "LangGraph · MCP · Python",
    summary:
      "用状态图串起输入检查、信息追问、多专科分析与结果复核，让用户看见一次健康咨询的处理过程。",
    features: [
      [
        "问诊编排",
        "将输入分析、多模态处理、风险检查与专科分派放在不同的工作节点中，独立规则可以提前终止普通路径。",
      ],
      [
        "协同与追踪",
        "专科任务可以并行，结果汇总后统一复核。前端呈现实际执行阶段，方便定位流程中断的位置。仅作技术演示和健康信息参考。",
      ],
    ],
  },
  {
    repo: "cityflow",
    name: "CityFlow · 网约车微服务",
    category: "Java 后端",
    tech: "Spring Cloud · Redis · Kafka · MySQL",
    summary:
      "用五个微服务和三个独立数据库组织网约车业务，处理并发接单、超时取消与高频位置上报。",
    features: [
      [
        "订单一致性",
        "合法迁移表约束订单状态，更新时结合版本检查和唯一索引处理重复请求。Redis 有序集合用于管理订单到期时间。",
      ],
      [
        "位置与负载",
        "通过 Redis GEO 查询附近司机。位置更新支持直接写入与 Kafka 异步处理两种入口，批量消费降低写入开销。",
      ],
    ],
  },
  {
    repo: "AIChat",
    name: "AIChat · 角色对话平台",
    category: "Java 后端",
    tech: "Spring AI · Redis · Milvus · SSE",
    summary:
      "把近期对话、长期画像和角色状态分开管理，在流式对话中保留不同角色各自的上下文。",
    features: [
      [
        "对话服务",
        "通过 Spring AI 对接兼容模型，利用服务端推送逐步返回内容。短期上下文使用按用户与角色分开的 Redis 列表。",
      ],
      [
        "长期信息",
        "以向量检索找回相关用户画像，角色状态则单独记录并随时间衰减。",
      ],
    ],
  },
  {
    repo: "MiniAgent",
    name: "MiniAgent · 智能体运行循环",
    category: "技术实验",
    tech: "Java 21 · Spring Boot · RestClient",
    summary:
      "从一次模型请求开始，拆解上下文组装、工具选择、执行结果回填和循环终止。",
    features: [
      [
        "实现路径",
        "用 HTTP 客户端直接与模型通信。运行循环决定是否执行工具、如何追加结果以及何时交还最终答案。",
      ],
      ["会话管理", "会话采用 Redis 存储并提供本地回退，持久化可以按需启用。"],
    ],
  },
];

const blogIndex = [
  {
    "id": "143982237",
    "title": "用 Java Swing 构建登录窗口：组件、布局与渲染",
    "tags": [
      "界面交互"
    ],
    "keywords": "Swing JFrame"
  },
  {
    "id": "143997856",
    "title": "从按钮点击到方法调用：Swing 事件分发机制",
    "tags": [
      "界面交互"
    ],
    "keywords": "ActionListener"
  },
  {
    "id": "144136706",
    "title": "登录与注册的交互设计：输入校验与用户状态",
    "tags": [
      "界面交互"
    ],
    "keywords": "登录 注册"
  },
  {
    "id": "144161810",
    "title": "动态数组的底层实现：扩容、移位与边界检查",
    "tags": [
      "数据结构与算法"
    ],
    "keywords": "数组 扩容"
  },
  {
    "id": "144311814",
    "title": "从鼠标事件到图形绘制：搭建 Java 画板",
    "tags": [
      "界面交互"
    ],
    "keywords": "鼠标事件"
  },
  {
    "id": "144399093",
    "title": "画板中的事件协作：工具选择如何影响鼠标绘制",
    "tags": [
      "界面交互"
    ],
    "keywords": "鼠标监听器"
  },
  {
    "id": "144453670",
    "title": "窗口刷新后如何还原画面：图形状态与重绘机制",
    "tags": [
      "界面交互",
      "Java基础"
    ],
    "keywords": "重绘 状态"
  },
  {
    "id": "144581798",
    "title": "递归与迭代的图形表达：从重复规则到复杂图案",
    "tags": [
      "数据结构与算法",
      "图像处理"
    ],
    "keywords": "递归 迭代"
  },
  {
    "id": "144802281",
    "title": "用递归生成山脊轮廓：曲线细分与绘制边界",
    "tags": [
      "数据结构与算法",
      "图像处理"
    ],
    "keywords": "递归 曲线"
  },
  {
    "id": "145078678",
    "title": "五子棋的核心逻辑：棋盘建模、胜负判定与悔棋",
    "tags": [
      "游戏开发",
      "界面交互"
    ],
    "keywords": "悔棋 游戏"
  },
  {
    "id": "145081200",
    "title": "从内存地址到数组布局：数据如何存储",
    "tags": [
      "Java基础"
    ],
    "keywords": "JVM 数组"
  },
  {
    "id": "145145930",
    "title": "像素级图像处理：RGB 分量、采样与滤镜",
    "tags": [
      "图像处理"
    ],
    "keywords": "RGB 像素"
  },
  {
    "id": "145058187",
    "title": "Java 跨平台执行原理：从源码编译到 JVM 运行",
    "tags": [
      "Java基础"
    ],
    "keywords": "JDK JVM"
  },
  {
    "id": "146269588",
    "title": "Java 表达式求值：运算规则与控制流",
    "tags": [
      "Java基础"
    ],
    "keywords": "逻辑 位运算"
  },
  {
    "id": "146379787",
    "title": "从字段到访问边界：Java 对象封装的设计",
    "tags": [
      "Java基础"
    ],
    "keywords": "封装"
  },
  {
    "id": "146590890",
    "title": "继承与接口：Java 类型体系中的复用与抽象",
    "tags": [
      "Java基础"
    ],
    "keywords": "继承 接口"
  },
  {
    "id": "146995300",
    "title": "批量图像处理：从图库采集到二值特征提取",
    "tags": [
      "图像处理"
    ],
    "keywords": "图片 二值化"
  },
  {
    "id": "147334159",
    "title": "以图搜图的实现：相似度计算与检索结果可视化",
    "tags": [
      "图像处理",
      "界面交互"
    ],
    "keywords": "图库 检索"
  },
  {
    "id": "151928092",
    "title": "并发更新为何丢失：共享状态与线程安全",
    "tags": [
      "并发编程"
    ],
    "keywords": "synchronized"
  },
  {
    "id": "153873361",
    "title": "Java 线程池的任务调度与资源复用",
    "tags": [
      "并发编程"
    ],
    "keywords": "线程池"
  },
  {
    "id": "152162593",
    "title": "MP3 播放器的实现：音频处理与播放列表联动",
    "tags": [
      "界面交互",
      "并发编程"
    ],
    "keywords": "音频 播放器"
  },
  {
    "id": "154215847",
    "title": "并发环境下的单例设计：延迟初始化与实例唯一性",
    "tags": [
      "Java基础"
    ],
    "keywords": "设计模式"
  },
  {
    "id": "154238069",
    "title": "Java 反射机制：运行时类型解析与成员访问",
    "tags": [
      "Java基础"
    ],
    "keywords": "Class 反射"
  },
  {
    "id": "154545528",
    "title": "从原子操作到 CAS：并发更新的正确性边界",
    "tags": [
      "并发编程"
    ],
    "keywords": "CAS"
  },
  {
    "id": "154870735",
    "title": "基于 AQS 构建互斥锁：状态竞争与等待队列",
    "tags": [
      "并发编程"
    ],
    "keywords": "AQS CAS"
  },
  {
    "id": "155109950",
    "title": "TCP 与 UDP 的传输语义：可靠性与时延的权衡",
    "tags": [
      "网络通信"
    ],
    "keywords": "TCP UDP"
  },
  {
    "id": "157068046",
    "title": "双人联机游戏架构：Java Socket 与战机状态同步",
    "tags": [
      "游戏开发",
      "网络通信"
    ],
    "keywords": "Socket TCP"
  },
  {
    "id": "157218381",
    "title": "网络通信的分层模型：从 IP 寻址到应用协议",
    "tags": [
      "网络通信"
    ],
    "keywords": "IP 分层"
  },
  {
    "id": "157432818",
    "title": "即时通信中的消息路由：私聊与广播",
    "tags": [
      "网络通信"
    ],
    "keywords": "广播 私聊"
  },
  {
    "id": "157730891",
    "title": "即时通信协议设计：身份绑定、消息分发与界面联动",
    "tags": [
      "网络通信",
      "界面交互"
    ],
    "keywords": "Socket 消息类型"
  },
  {
    "id": "159175614",
    "title": "手写 Web 容器：从注解扫描到 HTTP 请求处理",
    "tags": [
      "Web后端",
      "Java基础"
    ],
    "keywords": "HTTP 反射 注解"
  },
  {
    "id": "161058299",
    "title": "Spring Boot 前后端分离实践：登录接口与跨域配置",
    "tags": [
      "Web后端"
    ],
    "keywords": "Spring Boot CORS"
  },
  {
    "id": "160084473",
    "title": "Spring AI 多角色智能体架构：记忆、情绪与工具调度",
    "tags": [
      "AI智能体",
      "Web后端"
    ],
    "keywords": "Spring AI RAG Redis 记忆 Agent"
  },
  {
    "id": "161932540",
    "title": "从 BIO 到 NIO：连接管理与非阻塞 I/O",
    "tags": [
      "网络通信",
      "并发编程"
    ],
    "keywords": "BIO NIO"
  },
  {
    "id": "162395840",
    "title": "快速排序的分区机制与递归边界",
    "tags": [
      "数据结构与算法"
    ],
    "keywords": "递归 快排"
  },
  {
    "id": "166990748",
    "title": "AI Agent 架构导论：模型、工具与执行循环",
    "tags": [
      "AI智能体"
    ],
    "keywords": "AI Agent"
  },
  {
    "id": "context-engineering",
    "title": "上下文工程",
    "tags": [
      "AI智能体"
    ],
    "keywords": "Agent KV Cache Skill 提示词 缓存 压缩 隔离 子智能体 子Agent",
    "parts": [
      {
        "id": "167035778",
        "label": "静态前缀与 KV Cache"
      },
      {
        "id": "167488716",
        "label": "提示词组织与 Skill 加载"
      },
      {
        "id": "167691616",
        "label": "上下文压缩与子智能体隔离"
      }
    ]
  },
  {
    "id": "lab-cpu",
    "intro": "沿着数据通路单步执行，结合微指令和寄存器变化，追踪两次相同输出的来龙去脉。",
    "title": "八位模型机设计：微程序编写与指令执行验证",
    "lab": true,
    "tags": [
      "计算机组成",
      "微程序"
    ],
    "keywords": "模型机 寄存器 微指令 CPU OUT"
  },
  {
    "id": "lab-network",
    "intro": "从 VLAN 配置到 Wireshark 抓包，看看服务器如何用端口区分同一台电脑上的两名玩家。",
    "title": "跨 VLAN 通信：TCP 双人对战程序实现与抓包分析",
    "lab": true,
    "tags": [
      "计算机网络",
      "TCP"
    ],
    "keywords": "GNS3 Wireshark ARP ICMP VLAN DHCP Python 猜拳"
  },
  {
    "id": "lab-vision",
    "intro": "跟着一张车牌照片走过定位、字符分割和模板匹配，找出 8 和 B 容易混淆的原因。",
    "title": "车牌识别系统：基于 OpenCV 的车牌定位、字符分割与模板匹配",
    "lab": true,
    "tags": [
      "图像识别",
      "OpenCV"
    ],
    "keywords": "车牌 字符分割 模板匹配 Hu矩 C++"
  }
];

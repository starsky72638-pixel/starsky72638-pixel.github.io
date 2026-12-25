// 独立的阅读补充。按 CSDN 编号关联，不对原文做字符串替换。
const milestones = {
  143982237: {
    stage:"第一次搭建界面", intro:"从一个空窗口开始，把输入框和按钮放进同一个布局。",
    flow:["创建窗体","设置布局","添加组件","显示窗口"],
    demo:"Swing · 让窗口适应组件尺寸",
    code:`SwingUtilities.invokeLater(() -> {
    JFrame window = new JFrame("登录");
    window.setLayout(new FlowLayout());
    window.add(new JTextField(12));
    window.add(new JButton("登录"));
    window.pack();
    window.setVisible(true);
});`,
    explain:"在事件派发线程上创建窗口。pack() 根据布局和组件的首选尺寸计算窗口大小。把 12 改为 24 再运行，比较输入框与窗口的宽度。"
  },
  144453670: {
    stage:"让图形经得起刷新", intro:"窗口一变大，刚画的图就消失了。用保存的图形数据重新构造画面。",
    flow:["鼠标落点","记录图形","请求重绘","重放图形"],
    demo:"Swing · 从已保存的线段重绘",
    code:`private final List<Line2D> lines = new ArrayList<>();

@Override
protected void paintComponent(Graphics g) {
    super.paintComponent(g);
    for (Line2D line : lines) {
        ((Graphics2D) g).draw(line);
    }
}`,
    explain:"将片段放入 JPanel 子类，使用 java.util.List。鼠标释放时向 lines 添加一条 Line2D.Double，再调用 repaint()。缩放窗口两次，检查线段位置是否保持。"
  },
  145078678: {
    stage:"把规则写进棋盘", intro:"把绘制、轮流落子、胜负和悔棋放到同一局游戏里。",
    flow:["检查空位","记录落子","四向计数","结束或换手"],
    demo:"Java · 沿一个方向数连续棋子",
    code:`int count(int[][] b, int x, int y, int dx, int dy) {
    int color = b[x][y], n = 0;
    if (color == 0 || (dx == 0 && dy == 0)) return 0;
    for (x += dx, y += dy;
         x >= 0 && x < b.length && y >= 0 && y < b[x].length
         && b[x][y] == color; x += dx, y += dy) n++;
    return n;
}`,
    explain:"从合法落点出发，按横、竖和两条对角线分别做正反向计数。两边之和再加当前棋子。用边角连五和中间断开的棋形验证，悔棋后重新检查。"
  },
  147334159: {
    stage:"从像素到检索结果", intro:"选入图片和图库，计算相似度，再把匹配结果带回界面。",
    flow:["读入图片","生成特征","计算差异","显示候选"],
    demo:"Java · 比较两个等长二值特征",
    code:`int distance(boolean[] a, boolean[] b) {
    if (a.length != b.length) throw new IllegalArgumentException();
    int diff = 0;
    for (int i = 0; i < a.length; i++)
        if (a[i] != b[i]) diff++;
    return diff;
}`,
    explain:"每个不同的位贡献 1。先比较相同特征，再翻转一个位，距离应从 0 变成 1。最后用裁剪图、亮度变化图和无关图片检查排名。"
  },
  154870735: {
    stage:"走进锁的内部", intro:"从共享资源冲突追到 AQS 的状态、等待队列和释放过程。",
    flow:["尝试获取","失败后排队","持有者释放","唤醒并重试"],
    demo:"Java · 验证临界区是否互斥",
    code:`AtomicInteger inside = new AtomicInteger();
AtomicInteger peak = new AtomicInteger();
Runnable task = () -> {
    lock.lock();
    try {
        peak.accumulateAndGet(inside.incrementAndGet(), Math::max);
        Thread.yield();
    } finally {
        inside.decrementAndGet();
        lock.unlock();
    }
};`,
    explain:"让多个线程共享待测的 lock 和两个计数器，并发重复执行 task，等待全部任务结束。峰值超过 1 说明互斥失效。一次通过无法证明所有调度都正确，还应检查等待超时。"
  },
  157068046: {
    stage:"让两台电脑同局游戏", intro:"玩家操作通过 TCP 传给另一端，网络消息与游戏绘制在这里相遇。",
    flow:["采集操作","编码消息","服务端转发","对端更新"],
    demo:"Java · 按长度读取一帧数据",
    code:`byte[] readFrame(DataInputStream in) throws IOException {
    int size = in.readInt();
    if (size < 0 || size > 65536) throw new IOException("bad size");
    byte[] payload = new byte[size];
    in.readFully(payload);
    return payload;
}`,
    explain:"独立实验约定发送端先写四字节长度，再写消息体。把一帧拆成两次发送，再连续发送两帧，检查接收端能否分清边界。双方必须同时采用该格式。"
  },
  157730891: {
    stage:"给消息定义协议", intro:"从控制台的私发和广播走向带身份、消息类型和界面的通信程序。",
    flow:["读取类型","核对会话","选择接收者","分发消息"],
    demo:"Java · 区分广播与私发",
    code:`List<String> recipients(Set<String> online, String target) {
    if (target == null) return List.copyOf(online);
    if (!online.contains(target)) return List.of();
    return List.of(target);
}`,
    explain:"假定调用前已鉴权，且只有明确的广播请求会传 null。用三位在线用户测试广播、私发和目标离线，分别应返回 3、1、0 个接收者。"
  },
  159175614: {
    stage:"跟踪一次 HTTP 请求", intro:"把反射和注解接到网络入口，追踪路径怎样找到处理方法。",
    flow:["扫描注解","登记路由","解析请求","调用方法"],
    demo:"Java · 启动阶段检测重复路由",
    code:`Map<String, Method> routes = new HashMap<>();
void register(String verb, String path, Method handler) {
    String key = verb + " " + path;
    if (routes.putIfAbsent(key, handler) != null)
        throw new IllegalStateException("重复路由 " + key);
}`,
    explain:"假设启动时单线程扫描。先注册 GET /users 和 POST /users，再重复注册 GET /users。第三次应报告冲突，避免请求到达后才发现映射错误。"
  },
  160084473: {
    stage:"把记忆接入多角色系统", intro:"将短期对话、长期检索、角色状态和工具调用组织成一次回答。",
    flow:["定位角色","检索记忆","组合上下文","生成与回写"],
    demo:"Java 17 · 划分记忆作用域",
    code:`record Scope(String user, String role, String session) {}
Map<Scope, List<String>> history = new HashMap<>();
Scope a = new Scope("u1", "guide", "s1");
Scope b = new Scope("u1", "coach", "s1");
history.put(a, List.of("偏好短回答"));
System.out.println(history.getOrDefault(b, List.of()));`,
    explain:"单线程演示中，第二个角色应读到空列表。再分别改变用户和会话，检查隔离边界。真实系统仍需服务端鉴权，并给检索、缓存和回写使用一致的作用域。"
  },
  "context-engineering": {
    stage:"设计智能体的上下文", intro:"从 KV Cache 与 Skill 加载，到长任务中的上下文压缩与隔离。",
    flow:["估算预算","筛出长结果","提炼证据","复查约束"],
    demo:"Python · 检查剩余输入预算",
    code:`def remaining(window, prefix, history, tools, reserve):
    return window - prefix - history - tools - reserve

for tools in (6000, 800):
    print(remaining(8192, 1200, 1600, tools, 1024))`,
    explain:"示例使用假设的 token 数量，得到 −1632 和 3568。实际比较时固定问题和模型，分别保留完整工具结果与摘要，记录费用、时延和关键事实遗漏情况。"
  }
};
const featuredIds = ["160084473","159175614","157068046","context-engineering","154870735","147334159","lab-cpu","lab-network","lab-vision"];

// 代表作各自的判断条件与两条分支。与正文的节点树保持独立。
const decisions = {
  143982237:["添加组件后","窗口尺寸合适？","检查布局和间距","显示登录窗体"],
  144453670:["收到重绘事件","有图形记录？","只绘制背景","按顺序重绘图形"],
  145078678:["落子并检查四个方向","形成连五？","轮到另一方","记录胜者并停局"],
  147334159:["计算候选图差异","差异更小？","保留当前结果","更新最佳匹配"],
  154870735:["尝试获取锁","获取成功？","排队等待重试","执行后释放锁"],
  157068046:["接收消息帧长度","长度合法？","拒绝异常帧","完整读取消息体"],
  157730891:["接收已鉴权消息","指定接收方？","按广播规则分发","查找目标连接"],
  159175614:["扫描带注解的方法","路由已注册？","登记处理方法","报告路由冲突"],
  160084473:["按角色定位记忆","命中缓存？","检索并更新缓存","读取缓存结果"],
  "context-engineering":["计算可用输入预算","超出预算？","保留必要的原记录","提炼后复核约束"]
};
function decisionGraphic(id) {
  const [start,condition,no,yes]=decisions[id];
  return `<figure class="branch"><svg role="img" aria-label="${start}，${condition} 否：${no}。是：${yes}。" viewBox="0 0 420 232">
    <defs><marker id="arrowhead" orient="auto" markerWidth="7" markerHeight="7" refX="6" refY="3"><path d="M0 0L6 3L0 6Z" stroke="none" fill="currentColor"/></marker></defs>
    <g marker-end="url(#arrowhead)"><path d="M210 42V66"/><path d="M110 109H94V183"/><path d="M310 109H326V183"/></g>
    <g fill="var(--paper)"><rect x="115" y="3" width="190" height="39" rx="19"/><rect x="6" y="184" width="176" height="42" rx="8"/><rect x="238" y="184" width="176" height="42" rx="8"/></g>
    <path fill="var(--gold)" d="M210 67L310 109L210 151L110 109Z"/>
    <g fill="currentColor" stroke="none" text-anchor="middle" font-size="16">
      <text x="210" y="28">${start}</text><text x="210" y="115" fill="#122b49">${condition}</text>
      <text x="74" y="153">否</text><text x="346" y="153">是</text>
      <text x="94" y="211">${no}</text><text x="326" y="211">${yes}</text>
    </g></svg></figure>`;
}


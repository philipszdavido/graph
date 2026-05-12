class Edge {
  // a Node
  to;
  // Node
  from;
  // index of the edge in the from node's outputs and to node's inputs
  index;

  constructor(from, to) {
    this.to = to;
    this.from = from;
  }
}

class Node {
  id;
  inputs = [];
  outputs = [];

  constructor(id) {
    this.id = id;
  }
}

class Graph {
  nodes = [];

  createNode() {
    const newNode = new Node(this.nodes.length);
    this.nodes.push(newNode);
    return newNode;
  }

  addEdge(node1, node2) {
    // node1 points to node2
    // node1 -> node2

    // create edge
    const edge = new Edge(node1, node2);

    node1.outputs.push(edge);
    node2.inputs.push(edge);

  }

  print() {
    for (let index = 0; index < this.nodes.length; index++) {
      const node = this.nodes[index];
      console.log(node.id, node.inputs.map(edge => edge.from.id), node.outputs.map(edge => edge.to.id));
    }
  }
}

const graph = new Graph();

const A = graph.createNode();
A.id = "A";
const B = graph.createNode();
B.id = "B";

graph.addEdge(A, B);

graph.print();

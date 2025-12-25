class task {

    constructor(id, description, status, createdAt, updatedAt) {
        this.id = id;
        this.description = description; 
        this.status = "todo";           // 進行中 or 完了(Default:todo)
        this.createdAt = new Date();    // 作成時にDate.now()
        this.updatedAt = "";            // 更新時にDate.now() => 初期作成時は空にする
    }

    complete() {
        this.status = "done";
        this.updatedAt = new Date();
    }

}